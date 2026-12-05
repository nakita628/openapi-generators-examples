import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const collectionsHandler = new Hono()
  .get(
    '/collections',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bbox: Schema.optionalKey(
            Schema.Union([
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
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
                  ).check(Schema.isBetweenLength(4, 4)),
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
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
                  ).check(Schema.isBetweenLength(6, 6)),
                ),
              ),
            ]),
          ),
          datetime: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ collectionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/position',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ coords: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/position',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          coords: Schema.String.annotate({ description: 'Well Known Text Point definition' }),
          z: Schema.optionalKey(Schema.String),
          datetime: Schema.optionalKey(Schema.String),
          'parameter-name': Schema.optionalKey(Schema.Array(Schema.String)),
          crs: Schema.optionalKey(Schema.String),
          f: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/radius',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          coords: Schema.String,
          within: Schema.String.check(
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
          'within-units': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/radius',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          coords: Schema.String.annotate({ description: 'Well Known Text Point definition' }),
          within: Schema.Number,
          'within-units': Schema.String,
          z: Schema.optionalKey(Schema.String),
          datetime: Schema.optionalKey(Schema.String),
          'parameter-name': Schema.optionalKey(Schema.Array(Schema.String)),
          crs: Schema.optionalKey(Schema.String),
          f: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/area',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          coords: Schema.String,
          z: Schema.optionalKey(Schema.String),
          'parameter-name': Schema.optionalKey(Schema.String),
          crs: Schema.optionalKey(Schema.String),
          'resolution-x': Schema.optionalKey(Schema.String),
          'resolution-y': Schema.optionalKey(Schema.String),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/area',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          coords: Schema.String.annotate({ description: 'Well Known Text Polygon definition' }),
          z: Schema.optionalKey(Schema.String),
          datetime: Schema.optionalKey(Schema.String),
          'parameter-name': Schema.optionalKey(Schema.Array(Schema.String)),
          crs: Schema.optionalKey(Schema.String),
          'resolution-x': Schema.optionalKey(Schema.String),
          'resolution-y': Schema.optionalKey(Schema.String),
          f: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/cube',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bbox: Schema.Union([
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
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
                ).check(Schema.isBetweenLength(4, 4)),
              ),
            ),
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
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
                ).check(Schema.isBetweenLength(6, 6)),
              ),
            ),
          ]),
          z: Schema.optionalKey(Schema.String),
          'resolution-z': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/cube',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bbox: Schema.String,
          z: Schema.optionalKey(Schema.String),
          datetime: Schema.optionalKey(Schema.String),
          'parameter-name': Schema.optionalKey(Schema.Array(Schema.String)),
          crs: Schema.optionalKey(Schema.String),
          f: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/collections/:collectionId/trajectory', (c) => { throw new Error('Not implemented') })
  .post(
    '/collections/:collectionId/trajectory',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          coords: Schema.String.annotate({ description: 'Well Known Text LineString definition' }),
          z: Schema.optionalKey(Schema.String),
          datetime: Schema.optionalKey(Schema.String),
          'parameter-name': Schema.optionalKey(Schema.Array(Schema.String)),
          crs: Schema.optionalKey(Schema.String),
          f: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/corridor',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          coords: Schema.String,
          'corridor-width': Schema.String,
          'width-units': Schema.String,
          'corridor-height': Schema.String,
          'height-units': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/corridor',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          coords: Schema.String.annotate({ description: 'Well Known Text LineString definition' }),
          z: Schema.optionalKey(Schema.String),
          datetime: Schema.optionalKey(Schema.String),
          'parameter-name': Schema.optionalKey(Schema.Array(Schema.String)),
          'corridor-width': Schema.String,
          'width-units': Schema.String,
          'corridor-height': Schema.String,
          'height-units': Schema.String,
          'resolution-x': Schema.optionalKey(Schema.String),
          'resolution-y': Schema.optionalKey(Schema.String),
          crs: Schema.optionalKey(Schema.String),
          f: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/collections/:collectionId/items', (c) => { throw new Error('Not implemented') })
  .post(
    '/collections/:collectionId/items',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ bbox: Schema.String, datetime: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/items/:itemId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/collections/:collectionId/items/:itemId', (c) => { throw new Error('Not implemented') })
  .get('/collections/:collectionId/instances', (c) => { throw new Error('Not implemented') })
  .get('/collections/:collectionId/instances/:instanceId/position', (c) => { throw new Error('Not implemented') })
  .post('/collections/:collectionId/instances/:instanceId/position', (c) => { throw new Error('Not implemented') })
  .get('/collections/:collectionId/instances/:instanceId/radius', (c) => { throw new Error('Not implemented') })
  .post('/collections/:collectionId/instances/:instanceId/radius', (c) => { throw new Error('Not implemented') })
  .get(
    '/collections/:collectionId/instances/:instanceId/area',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/collections/:collectionId/instances/:instanceId/area', (c) => { throw new Error('Not implemented') })
  .get('/collections/:collectionId/instances/:instanceId/cube', (c) => { throw new Error('Not implemented') })
  .post('/collections/:collectionId/instances/:instanceId/cube', (c) => { throw new Error('Not implemented') })
  .get('/collections/:collectionId/instances/:instanceId/trajectory', (c) => { throw new Error('Not implemented') })
  .post('/collections/:collectionId/instances/:instanceId/trajectory', (c) => { throw new Error('Not implemented') })
  .get('/collections/:collectionId/instances/:instanceId/corridor', (c) => { throw new Error('Not implemented') })
  .post('/collections/:collectionId/instances/:instanceId/corridor', (c) => { throw new Error('Not implemented') })
  .get('/collections/:collectionId/locations', (c) => { throw new Error('Not implemented') })
  .post(
    '/collections/:collectionId/locations',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bbox: Schema.optionalKey(Schema.String),
          datetime: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/locations/:locationId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ locationId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/locations/:locationId',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datetime: Schema.optionalKey(Schema.String),
          'parameter-name': Schema.optionalKey(Schema.Array(Schema.String)),
          crs: Schema.optionalKey(Schema.String),
          f: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/collections/:collectionId/instances/:instanceId/locations', (c) => { throw new Error('Not implemented') })
  .post('/collections/:collectionId/instances/:instanceId/locations', (c) => { throw new Error('Not implemented') })
  .get('/collections/:collectionId/instances/:instanceId/locations/:locationId', (c) => { throw new Error('Not implemented') })
  .post('/collections/:collectionId/instances/:instanceId/locations/:locationId', (c) => { throw new Error('Not implemented') })
