import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Changes: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        description: 'The individual changes',
                      }),
                    ),
                    Done: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Whether the last reported change is the last of the full history',
                      }),
                    ),
                    Last: Schema.optionalKey(
                      Schema.Number.annotate({
                        description:
                          'The index of the last reported change, can be used for the `since` argument in subsequent calls to this route',
                      }),
                    ),
                  }).annotate({
                    description: 'The list of changes',
                    jsonSchemaExamples: [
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
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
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
