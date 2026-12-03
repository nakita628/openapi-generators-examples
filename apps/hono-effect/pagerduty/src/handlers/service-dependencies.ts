import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const serviceDependenciesHandler = new Hono()
  .post(
    '/service_dependencies/associate',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          relationships: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                supporting_service: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.optionalKey(Schema.String),
                  }).annotate({
                    description:
                      'The reference to the service that supports the dependent service.',
                  }),
                ),
                dependent_service: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.optionalKey(Schema.String),
                  }).annotate({
                    description:
                      'The reference to the service that is dependent on the supporting service.',
                  }),
                ),
              }),
            ).annotate({ description: 'List of all service dependencies to be created.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_dependencies/business_services/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/service_dependencies/disassociate',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          relationships: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                supporting_service: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.optionalKey(Schema.String),
                  }).annotate({
                    description:
                      'The reference to the service that supports the dependent service.',
                  }),
                ),
                dependent_service: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.optionalKey(Schema.String),
                  }).annotate({
                    description:
                      'The reference to the service that is dependent on the supporting service.',
                  }),
                ),
              }),
            ).annotate({ description: 'List of all service dependencies to be deleted.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_dependencies/technical_services/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
