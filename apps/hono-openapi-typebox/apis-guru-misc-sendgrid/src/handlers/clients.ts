import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AdvancedStatsOpensSchema } from '../components'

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

export const clientsHandler = new Hono()
  .get(
    '/clients/stats',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve your email statistics segmented by client type.**\n\n**We only store up to 7 days of email activity in our database.** By default, 500 items will be returned per request via the Advanced Stats API endpoints.\n\nAdvanced Stats provide a more in-depth view of your email statistics and the actions taken by your recipients. You can segment these statistics by geographic location, device type, client type, browser, and mailbox provider. For more information about statistics, please see our [Statistics Overview](https://sendgrid.com/docs/ui/analytics-and-reporting/stats-overview/).',
      operationId: 'GET_clients-stats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      date: '2014-10-01',
                      stats: [
                        { metrics: { opens: 1, unique_opens: 1 }, name: 'Gmail', type: 'client' },
                      ],
                    },
                    {
                      date: '2014-10-02',
                      stats: [
                        { metrics: { opens: 0, unique_opens: 0 }, name: 'Gmail', type: 'client' },
                      ],
                    },
                  ],
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      date: Type.Optional(
                        Type.String({ description: 'The date that the statistics were gathered.' }),
                      ),
                      stats: Type.Optional(
                        Type.Array(
                          Type.Object({
                            metrics: Type.Optional(AdvancedStatsOpensSchema),
                            name: Type.Optional(
                              Type.String({
                                description: 'The name of the specific segmentation.',
                              }),
                            ),
                            type: Type.Optional(
                              Type.String({ description: 'The type of segmentation.' }),
                            ),
                          }),
                          { description: 'The list of statistics.' },
                        ),
                      ),
                    }),
                  ),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve email statistics by client type.',
      tags: ['Stats'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start_date: Type.String(),
          end_date: Type.Optional(Type.String()),
          aggregated_by: Type.Optional(
            Type.Union([Type.Literal('day'), Type.Literal('week'), Type.Literal('month')]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clients/:client_type/stats',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve your email statistics segmented by a specific client type.**\n\n**We only store up to 7 days of email activity in our database.** By default, 500 items will be returned per request via the Advanced Stats API endpoints.\n\n## Available Client Types\n- phone\n- tablet\n- webmail\n- desktop\n\nAdvanced Stats provide a more in-depth view of your email statistics and the actions taken by your recipients. You can segment these statistics by geographic location, device type, client type, browser, and mailbox provider. For more information about statistics, please see our [Statistics Overview](https://sendgrid.com/docs/ui/analytics-and-reporting/stats-overview/).',
      operationId: 'GET_clients-client_type-stats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      date: '2014-10-01',
                      stats: [
                        { metrics: { opens: 1, unique_opens: 1 }, name: 'Gmail', type: 'client' },
                      ],
                    },
                    {
                      date: '2014-10-02',
                      stats: [
                        { metrics: { opens: 0, unique_opens: 0 }, name: 'Gmail', type: 'client' },
                      ],
                    },
                  ],
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      date: Type.Optional(
                        Type.String({ description: 'The date that the statistics were gathered.' }),
                      ),
                      stats: Type.Optional(
                        Type.Array(
                          Type.Object({
                            metrics: Type.Optional(AdvancedStatsOpensSchema),
                            name: Type.Optional(
                              Type.String({
                                description: 'The name of the specific segmentation.',
                              }),
                            ),
                            type: Type.Optional(
                              Type.String({ description: 'The type of segmentation.' }),
                            ),
                          }),
                          { description: 'The list of statistics.' },
                        ),
                      ),
                    }),
                  ),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve stats by a specific client type.',
      tags: ['Stats'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          client_type: Type.Union([
            Type.Literal('phone'),
            Type.Literal('tablet'),
            Type.Literal('webmail'),
            Type.Literal('desktop'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start_date: Type.String(),
          end_date: Type.Optional(Type.String()),
          aggregated_by: Type.Optional(
            Type.Union([Type.Literal('day'), Type.Literal('week'), Type.Literal('month')]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
