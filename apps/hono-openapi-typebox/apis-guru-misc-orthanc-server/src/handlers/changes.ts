import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const changesHandler = new Hono()
  .get(
    '/changes',
    describeRoute({
      deprecated: false,
      description:
        'Whenever Orthanc receives a new DICOM instance, this event is recorded in the so-called _Changes Log_. This enables remote scripts to react to the arrival of new DICOM resources. A typical application is auto-routing, where an external script waits for a new DICOM instance to arrive into Orthanc, then forward this instance to another modality.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      Changes: Type.Optional(
                        Type.Array(Type.Object({}), { description: 'The individual changes' }),
                      ),
                      Done: Type.Optional(
                        Type.Boolean({
                          description:
                            'Whether the last reported change is the last of the full history',
                        }),
                      ),
                      Last: Type.Optional(
                        Type.Number({
                          description:
                            'The index of the last reported change, can be used for the `since` argument in subsequent calls to this route',
                        }),
                      ),
                    },
                    {
                      description: 'The list of changes',
                      examples: [
                        {
                          Changes: [
                            {
                              ChangeType: 'NewInstance',
                              Date: '20180414T091510',
                              ID: '055bfbaf-2aae936c-82ed5a9a-9267f8b7-416a4000',
                              Path: '/instances/055bfbaf-2aae936c-82ed5a9a-9267f8b7-416a4000',
                              ResourceType: 'Instance',
                              Seq: 1,
                            },
                            {
                              ChangeType: 'NewSeries',
                              Date: '20180414T091510',
                              ID: '318603c5-03e8cffc-a82b6ee1-3ccd3c1e-18d7e3bb',
                              Path: '/series/318603c5-03e8cffc-a82b6ee1-3ccd3c1e-18d7e3bb',
                              ResourceType: 'Series',
                              Seq: 2,
                            },
                          ],
                          Done: false,
                          Last: 2,
                        },
                      ],
                    },
                  ),
                ),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'List changes',
      tags: ['Tracking changes'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          since: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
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
  .delete(
    '/changes',
    describeRoute({
      deprecated: false,
      description: 'Clear the full history stored in the changes log',
      responses: { '200': { description: '' } },
      summary: 'Clear changes',
      tags: ['Tracking changes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
