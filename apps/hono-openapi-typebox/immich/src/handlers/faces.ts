import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AssetFaceCreateDtoSchema,
  AssetFaceDeleteDtoSchema,
  AssetFaceResponseDtoSchema,
  FaceDtoSchema,
  PersonResponseDtoSchema,
} from '../components'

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

export const facesHandler = new Hono()
  .get(
    '/faces',
    describeRoute({
      description: 'Retrieve all faces belonging to an asset.',
      operationId: 'getFaces',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AssetFaceResponseDtoSchema))),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve faces for asset',
      tags: ['Faces'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/faces',
    describeRoute({
      description:
        'Create a new face that has not been discovered by facial recognition. The content of the bounding box is considered a face.',
      operationId: 'createFace',
      responses: { '201': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Create a face',
      tags: ['Faces'],
    }),
    validator('json', toStandardSchemaV1(AssetFaceCreateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/faces/:id',
    describeRoute({
      description:
        'Re-assign the face provided in the body to the person identified by the id in the path parameter.',
      operationId: 'reassignFacesById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PersonResponseDtoSchema)) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Re-assign a face to another person',
      tags: ['Faces'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(FaceDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/faces/:id',
    describeRoute({
      description: 'Delete a face identified by the id. Optionally can be force deleted.',
      operationId: 'deleteFace',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete a face',
      tags: ['Faces'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AssetFaceDeleteDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
