import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SubscriptionNotFoundFaultSchema,
  SourceNotFoundFaultSchema,
  RemoveSourceIdentifierFromSubscriptionResultSchema,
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

export const actionRemoveSourceIdentifierFromSubscriptionHandler = new Hono()
  .get(
    '/#Action=RemoveSourceIdentifierFromSubscription',
    describeRoute({
      operationId: 'GET_RemoveSourceIdentifierFromSubscription',
      description:
        'Removes a source identifier from an existing Amazon DocumentDB event notification subscription.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(RemoveSourceIdentifierFromSubscriptionResultSchema),
              ),
            },
          },
        },
        '480': {
          description: 'SubscriptionNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SubscriptionNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'SourceNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SourceNotFoundFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          SubscriptionName: Type.String(),
          SourceIdentifier: Type.String(),
          Action: Type.Literal('RemoveSourceIdentifierFromSubscription'),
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
    '/#Action=RemoveSourceIdentifierFromSubscription',
    describeRoute({
      operationId: 'POST_RemoveSourceIdentifierFromSubscription',
      description:
        'Removes a source identifier from an existing Amazon DocumentDB event notification subscription.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(RemoveSourceIdentifierFromSubscriptionResultSchema),
              ),
            },
          },
        },
        '480': {
          description: 'SubscriptionNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SubscriptionNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'SourceNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SourceNotFoundFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('RemoveSourceIdentifierFromSubscription'),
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
