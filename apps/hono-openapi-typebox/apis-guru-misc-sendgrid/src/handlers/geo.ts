import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AdvancedStatsClicksOpensSchema } from '../components'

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

export const geoHandler = new Hono().get(
  '/geo/stats',
  describeRoute({
    description:
      '**This endpoint allows you to retrieve your email statistics segmented by country and state/province.**\n\n**We only store up to 7 days of email activity in our database.** By default, 500 items will be returned per request via the Advanced Stats API endpoints.\n\nAdvanced Stats provide a more in-depth view of your email statistics and the actions taken by your recipients. You can segment these statistics by geographic location, device type, client type, browser, and mailbox provider. For more information about statistics, please see our [User Guide](https://sendgrid.com/docs/User_Guide/Statistics/index.html).',
    operationId: 'GET_geo-stats',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: [
                  {
                    date: '2015-10-11',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-12',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-13',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-14',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-15',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-16',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-17',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-18',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-19',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-20',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-21',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 1, unique_clicks: 0, unique_opens: 1 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-22',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-23',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-24',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-25',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-26',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-27',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-28',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-29',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-30',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-31',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-11-01',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-11-02',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-11-03',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-11-04',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-11-05',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-11-06',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-11-07',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-11-08',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-11-09',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-11-10',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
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
                          metrics: Type.Optional(AdvancedStatsClicksOpensSchema),
                          name: Type.Optional(
                            Type.String({ description: 'The name of the specific segmentation.' }),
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
    summary: 'Retrieve email statistics by country and state/province.',
    tags: ['Stats'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        country: Type.Optional(Type.Union([Type.Literal('US'), Type.Literal('CA')])),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        aggregated_by: Type.Optional(
          Type.Union([Type.Literal('day'), Type.Literal('week'), Type.Literal('month')]),
        ),
        start_date: Type.String(),
        end_date: Type.Optional(Type.String()),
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
