import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GetLicenseResultSchema } from '../components'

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

export const licenseHandler = new Hono()
  .get(
    '/license',
    describeRoute({
      description: 'Returns license content.',
      operationId: 'getLicense',
      responses: {
        '200': {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/license/getLicense.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(GetLicenseResultSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns license content.',
      tags: ['License'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/license/refresh',
    describeRoute({
      description:
        'Refreshes license content. This method returns OK immediately and license is refreshed asynchronously. It takes a while (usually a few seconds) for the license to be actually refreshed.',
      operationId: 'refresh',
      responses: { '204': { description: 'Success' } },
      summary: 'Refreshes license content.',
      tags: ['License'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
