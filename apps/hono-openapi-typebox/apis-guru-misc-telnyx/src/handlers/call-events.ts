import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GenericErrorResponseResponse, ListCallEventsResponseResponse } from '../components'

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

export const callEventsHandler = new Hono().get(
  '/call_events',
  describeRoute({
    description:
      'Filters call events by given filter parameters. Events are ordered by `event_timestamp`. If filter for `call_leg_id` or `call_session_id` is not present, it only filters events from the last 24 hours.\n\n**Note**: Only one `filter[event_timestamp]` can be passed.\n',
    operationId: 'listCallEvents',
    responses: { '200': ListCallEventsResponseResponse, default: GenericErrorResponseResponse },
    summary: 'List call events',
    tags: ['Debugging'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        'filter[call_leg_id]': Type.Optional(Type.String({ format: 'uuid' })),
        'filter[call_session_id]': Type.Optional(Type.String({ format: 'uuid' })),
        'filter[status]': Type.Optional(
          Type.Union([Type.Literal('delivered'), Type.Literal('failed')], {
            examples: ['delivered'],
          }),
        ),
        'filter[type]': Type.Optional(
          Type.Union([Type.Literal('command'), Type.Literal('webhook')], { examples: ['webhook'] }),
        ),
        'filter[event_timestamp][gt]': Type.Optional(
          Type.String({ examples: ['2019-03-29T11:10:00Z'] }),
        ),
        'filter[event_timestamp][gte]': Type.Optional(
          Type.String({ examples: ['2019-03-29T11:10:00Z'] }),
        ),
        'filter[event_timestamp][lt]': Type.Optional(
          Type.String({ examples: ['2019-03-29T11:10:00Z'] }),
        ),
        'filter[event_timestamp][lte]': Type.Optional(
          Type.String({ examples: ['2019-03-29T11:10:00Z'] }),
        ),
        'filter[event_timestamp][eq]': Type.Optional(
          Type.String({ examples: ['2019-03-29T11:10:00Z'] }),
        ),
        'page[number]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
