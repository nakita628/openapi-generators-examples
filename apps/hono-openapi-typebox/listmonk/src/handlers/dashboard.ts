import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DashboardChartSchema, DashboardCountSchema } from '../components'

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

export const dashboardHandler = new Hono()
  .get(
    '/dashboard/charts',
    describeRoute({
      tags: ['Miscellaneous'],
      description: 'returns chart data points to render on the dashboard.',
      operationId: 'getDashboardCharts',
      responses: {
        '200': {
          description: 'chart data points',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(DashboardChartSchema) })),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboard/counts',
    describeRoute({
      tags: ['Miscellaneous'],
      description: 'returns stats counts to show on the dashboard',
      operationId: 'getDashboardCounts',
      responses: {
        '200': {
          description: 'stat counts',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(DashboardCountSchema) })),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
