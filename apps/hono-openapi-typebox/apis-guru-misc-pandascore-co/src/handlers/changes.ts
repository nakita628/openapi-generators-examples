import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  IncidentModifiedAtSchema,
  TypeOverChangeIncidentsSchema,
  VideogameOverChangeIncidentsSchema,
  ChangeIncidentsResponse,
  Error400Response,
  Error401Response,
  Error403Response,
  Error404Response,
  Error422Response,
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

export const changesHandler = new Hono().get(
  '/changes',
  describeRoute({
    description:
      'Get the latest updates.\n\nThis endpoint only provides the latest change for an object. It does not keep track of previous changes.',
    operationId: 'get_changes',
    responses: {
      '200': ChangeIncidentsResponse,
      '400': Error400Response,
      '401': Error401Response,
      '403': Error403Response,
      '404': Error404Response,
      '422': Error422Response,
    },
    summary: 'List changes',
    tags: ['Incidents'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        page: Type.Optional(
          Type.Union([
            Type.Optional(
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
            Type.Object(
              {
                number: Type.Optional(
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
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 1,
                        () => 'must be >= 1',
                      ),
                      (value) => Number(value) <= 100,
                      () => 'must be <= 100',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { additionalProperties: false },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        type: Type.Optional(TypeOverChangeIncidentsSchema),
        since: Type.Optional(IncidentModifiedAtSchema),
        videogame: Type.Optional(VideogameOverChangeIncidentsSchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
