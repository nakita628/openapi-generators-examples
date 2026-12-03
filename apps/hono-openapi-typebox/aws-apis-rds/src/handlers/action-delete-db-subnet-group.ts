import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DBSubnetGroupNotFoundFaultSchema,
  InvalidDBSubnetGroupStateFaultSchema,
  InvalidDBSubnetStateFaultSchema,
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

export const actionDeleteDbSubnetGroupHandler = new Hono()
  .get(
    '/#Action=DeleteDBSubnetGroup',
    describeRoute({
      operationId: 'GET_DeleteDBSubnetGroup',
      description:
        '<p>Deletes a DB subnet group.</p> <note> <p>The specified database subnet group must not be associated with any DB instances.</p> </note>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidDBSubnetGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidDBSubnetGroupStateFaultSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidDBSubnetStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidDBSubnetStateFaultSchema)) },
          },
        },
        '482': {
          description: 'DBSubnetGroupNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBSubnetGroupNotFoundFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          DBSubnetGroupName: Type.String(),
          Action: Type.Literal('DeleteDBSubnetGroup'),
          Version: Type.Literal('2014-10-31'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DeleteDBSubnetGroup',
    describeRoute({
      operationId: 'POST_DeleteDBSubnetGroup',
      description:
        '<p>Deletes a DB subnet group.</p> <note> <p>The specified database subnet group must not be associated with any DB instances.</p> </note>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidDBSubnetGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidDBSubnetGroupStateFaultSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidDBSubnetStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidDBSubnetStateFaultSchema)) },
          },
        },
        '482': {
          description: 'DBSubnetGroupNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBSubnetGroupNotFoundFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('DeleteDBSubnetGroup'),
          Version: Type.Literal('2014-10-31'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
