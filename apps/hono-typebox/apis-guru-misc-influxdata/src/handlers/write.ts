import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { WritePrecisionSchema } from '../components'

export const writeHandler = new Hono().post(
  '/write',
  tbValidator(
    'query',
    Type.Object({
      org: Type.String({
        description: 'All points within batch are written to this organization.',
      }),
      orgID: Type.Optional(Type.String()),
      bucket: Type.String({ description: 'All points within batch are written to this bucket.' }),
      precision: Type.Optional(WritePrecisionSchema),
    }),
  ),
  tbValidator(
    'header',
    Type.Object({
      'zap-trace-span': Type.Optional(Type.String()),
      'content-encoding': Type.Optional(
        Type.Union([Type.Literal('gzip'), Type.Literal('identity')], {
          description:
            'Specifies that the line protocol in the body is encoded with gzip or not encoded with identity.',
          default: 'identity',
        }),
      ),
      'content-type': Type.Optional(
        Type.Union(
          [
            Type.Literal('text/plain'),
            Type.Literal('text/plain; charset=utf-8'),
            Type.Literal('application/vnd.influx.arrow'),
          ],
          {
            description:
              'Text/plain specifies the text line protocol; charset is assumed to be utf-8.',
            default: 'text/plain; charset=utf-8',
          },
        ),
      ),
      'content-length': Type.Optional(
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
      accept: Type.Optional(
        Type.Literal('application/json', {
          description: 'The return format for errors.',
          default: 'application/json',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
