import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AssociationSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const associationsHandler = new Hono()
  .get(
    '/Associations/:ObjectId',
    describeRoute({
      security: [{ OAuth2: ['files', 'files.read'] }],
      tags: ['Files'],
      summary: 'Retrieves an association object using a unique object ID',
      operationId: 'getAssociationsByObject',
      description: 'By passing in the appropriate options, you can retrieve an association',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AssociationSchema))),
              example:
                '[ { "SendWithObject":false, "Name":"testfile.pdf", "Size":12357, "CreatedDateUtc":"2020-12-10T01:22:00.0000000", "AssociationDateUtc":"2020-12-10T01:22:00.0000000", "FileId":"6beccb4a-0d7d-4518-93f3-e0cd1dccb254", "ObjectId":"1270bf7c-5d18-473a-9231-1e36c4bd33ed", "ObjectType":"Business", "ObjectGroup":"Contact" } ]',
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ObjectId: Type.String({
            format: 'uuid',
            examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pagesize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: ['50'], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: ['2'], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union(
              [
                Type.Literal('Name'),
                Type.Literal('Size'),
                Type.Literal('CreatedDateUtc'),
                Type.Literal('AssociationDateUtc'),
              ],
              {
                examples: ['Associations/{ObjectId}?sort=CreatedDateUtc'],
                default: 'CreatedDateUtc',
              },
            ),
          ),
          direction: Type.Optional(
            Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
              examples: ['Associations/{ObjectId}?sort=CreatedDateUtc&direction=DESC'],
            }),
          ),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Associations/Count',
    describeRoute({
      security: [{ OAuth2: ['files', 'files.read'] }],
      tags: ['Files'],
      summary: 'Retrieves a count of associations for a list of objects.',
      operationId: 'getAssociationsCount',
      description:
        'By passing in the appropriate options, you can retrieve the association count for objects',
      responses: {
        '200': {
          description: 'A dictionary of the object Ids and associations count',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {},
                    {
                      examples: [
                        '{ "19d4fc59-e799-410f-912b-03d4ab294d73": 2, "82195976-5175-45d4-926e-807ff10892e7": 1, "a8547af2-2900-4879-98b8-f1a780c78feb": 0}',
                      ],
                    },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ObjectIds: Type.Array(
            Type.String({ format: 'uuid', examples: ['1270bf7c-5d18-473a-9231-1e36c4bd33ed'] }),
          ),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
