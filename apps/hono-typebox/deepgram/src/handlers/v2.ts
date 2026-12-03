import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  V2SpeakPostParametersCallbackMethodSchema,
  V2SpeakPostParametersTagSchema,
  V2SpeakPostParametersBitRate0Schema,
  V2SpeakPostParametersContainerSchema,
  V2SpeakPostParametersEncodingSchema,
  V2SpeakPostParametersExpressivitySchema,
  V2SpeakPostParametersSampleRateSchema,
  V2SpeakPostParametersPrioritySchema,
  SpeakV2RequestSchema,
} from '../components'

export const v2Handler = new Hono().post(
  '/v2/speak',
  tbValidator(
    'query',
    Type.Object({
      callback: Type.Optional(Type.String()),
      callback_method: Type.Optional(
        Type.Intersect([V2SpeakPostParametersCallbackMethodSchema], { default: 'POST' }),
      ),
      mip_opt_out: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            default: 'false',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      tag: Type.Optional(V2SpeakPostParametersTagSchema),
      bit_rate: Type.Optional(
        Type.Union(
          [
            V2SpeakPostParametersBitRate0Schema,
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 4000,
                  () => 'must be >= 4000',
                ),
                (value) => Number(value) <= 650000,
                () => 'must be <= 650000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 4000,
                  () => 'must be >= 4000',
                ),
                (value) => Number(value) <= 192000,
                () => 'must be <= 192000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ],
          { default: 48000 },
        ),
      ),
      container: Type.Optional(
        Type.Intersect([V2SpeakPostParametersContainerSchema], { default: 'wav' }),
      ),
      encoding: Type.Optional(
        Type.Intersect([V2SpeakPostParametersEncodingSchema], { default: 'mp3' }),
      ),
      expressivity: Type.Optional(
        Type.Intersect([V2SpeakPostParametersExpressivitySchema], { default: 0 }),
      ),
      model: Type.String(),
      normalize_volume: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            default: 'true',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      sample_rate: Type.Optional(
        Type.Intersect([V2SpeakPostParametersSampleRateSchema], { default: 24000 }),
      ),
      speed: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '1',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0.5,
                () => 'must be >= 0.5',
              ),
              (value) => Number(value) <= 1.5,
              () => 'must be <= 1.5',
            ),
            (value) =>
              ((number) =>
                (Number.isInteger(number) && (1 / 0.05) % 1 === 0) ||
                ((remainder) =>
                  Math.min(
                    Math.abs(remainder),
                    Math.abs(remainder - 0.05),
                    Math.abs(remainder + 0.05),
                  ) < 1e-10)(number % 0.05))(Number(value)),
            () => 'must be multiple of 0.05',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      priority: Type.Optional(V2SpeakPostParametersPrioritySchema),
    }),
  ),
  tbValidator('json', SpeakV2RequestSchema),
  (c) => { throw new Error('Not implemented') },
)
