import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const selectedMultipleHandler = new Hono().get(
  '/selected-multiple',
  tbValidator(
    'query',
    Type.Object({
      selectors: Type.Optional(Type.Array(Type.String())),
      url: Type.String(),
      headers: Type.Optional(Type.Record(Type.String(), Type.String())),
      timeout: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 30000,
            () => 'must be <= 30000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      js: Type.Optional(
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
      js_timeout: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '2000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 20000,
            () => 'must be <= 20000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      proxy: Type.Optional(
        Type.Union([Type.Literal('datacenter'), Type.Literal('residential')], {
          default: 'datacenter',
        }),
      ),
      country: Type.Optional(
        Type.Union(
          [
            Type.Literal('us'),
            Type.Literal('gb'),
            Type.Literal('de'),
            Type.Literal('it'),
            Type.Literal('fr'),
            Type.Literal('ca'),
            Type.Literal('es'),
            Type.Literal('ru'),
            Type.Literal('jp'),
            Type.Literal('kr'),
          ],
          { default: 'us' },
        ),
      ),
      device: Type.Optional(
        Type.Union([Type.Literal('desktop'), Type.Literal('mobile'), Type.Literal('tablet')], {
          default: 'desktop',
        }),
      ),
      error_on_404: Type.Optional(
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
      error_on_redirect: Type.Optional(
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
