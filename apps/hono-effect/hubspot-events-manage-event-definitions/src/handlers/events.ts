import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  BatchedBehavioralEventHttpCompletionRequestSchema,
  ExternalBehavioralEventPropertyCreateSchema,
  ExternalBehavioralEventPropertyDefinitionPatchSchema,
  ExternalBehavioralEventTypeDefinitionEggSchema,
  ExternalBehavioralEventTypeDefinitionPatchSchema,
} from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events/2026-09/event-definitions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          includeProperties: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [null] }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [null] }),
          ),
          searchString: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          sortOrder: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/2026-09/event-definitions',
    sValidator('json', Schema.toStandardSchemaV1(ExternalBehavioralEventTypeDefinitionEggSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/2026-09/event-definitions/:eventName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/2026-09/event-definitions/:eventName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/2026-09/event-definitions/:eventName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ExternalBehavioralEventTypeDefinitionPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/2026-09/event-definitions/:eventName/property',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ExternalBehavioralEventPropertyCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/2026-09/event-definitions/:eventName/property/:propertyName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          propertyName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/2026-09/event-definitions/:eventName/property/:propertyName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          propertyName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ExternalBehavioralEventPropertyDefinitionPatchSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/2026-09/send/batch',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(BatchedBehavioralEventHttpCompletionRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
