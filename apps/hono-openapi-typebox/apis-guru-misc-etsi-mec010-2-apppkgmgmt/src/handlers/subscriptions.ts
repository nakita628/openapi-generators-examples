import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AppPkgSubscriptionSchema,
  AppPkgSubscriptionInfoSchema,
  AppPkgSubscriptionLinkListSchema,
  _204Response,
  _400Response,
  _401Response,
  _403Response,
  _404Response,
  _406Response,
  _429Response,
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

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    describeRoute({
      description:
        'used to retrieve the information of subscriptions to individual application package resource in MEO package',
      operationId: 'subscriptionsGET',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppPkgSubscriptionLinkListSchema)),
            },
          },
          description: 'List of zero or more subscriptions',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '406': _406Response,
        '429': _429Response,
      },
      summary:
        'used to retrieve the information of subscriptions to individual application package resource in MEO',
      tags: ['app-pkgm'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions',
    describeRoute({
      description: 'Subscribe to notifications about on-boarding an application package',
      operationId: 'subscriptionsPOST',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppPkgSubscriptionInfoSchema)),
            },
          },
          description: 'Successful response for created subscription',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '406': _406Response,
        '429': _429Response,
      },
      summary: 'Subscribe to notifications about on-boarding an application package',
      tags: ['app-pkgm'],
    }),
    validator('json', toStandardSchemaV1(AppPkgSubscriptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId',
    describeRoute({
      description:
        'Used to represent an individual subscription to notifications about application package changes.',
      operationId: 'individualSubscriptionGET',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppPkgSubscriptionInfoSchema)),
            },
          },
          description: 'Representation of the resource.',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '406': _406Response,
        '429': _429Response,
      },
      summary:
        'Used to represent an individual subscription to notifications about application package changes.',
      tags: ['app-pkgm'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ subscriptionId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:subscriptionId',
    describeRoute({
      description:
        'Deletes the individual subscription to notifications about application package changes in MEO.',
      operationId: 'individualSubscriptionDELETE',
      responses: {
        '204': _204Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '429': _429Response,
      },
      summary:
        'Deletes the individual subscription to notifications about application package changes in MEO.',
      tags: ['app-pkgm'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ subscriptionId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
