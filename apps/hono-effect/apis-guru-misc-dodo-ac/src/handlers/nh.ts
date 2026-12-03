import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const nhHandler = new Hono()
  .get(
    '/nh/art',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hasfake: Schema.optionalKey(Schema.String),
          excludedetails: Schema.optionalKey(Schema.String),
          thumbsize: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/art/:artwork',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ artwork: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbsize: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/bugs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          month: Schema.optionalKey(Schema.String),
          excludedetails: Schema.optionalKey(Schema.String),
          thumbsize: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/bugs/:bug',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bug: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbsize: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/clothing',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.optionalKey(
            Schema.Literals([
              'Tops',
              'Bottoms',
              'Dress-up',
              'Headwear',
              'Accessories',
              'Socks',
              'Shoes',
              'Bags',
              'Umbrellas',
            ]),
          ),
          color: Schema.optionalKey(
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
                  Schema.Literals([
                    'Aqua',
                    'Beige',
                    'Black',
                    'Blue',
                    'Brown',
                    'Colorful',
                    'Gray',
                    'Green',
                    'Orange',
                    'Pink',
                    'Purple',
                    'Red',
                    'White',
                    'Yellow',
                  ]),
                ),
              ),
            ),
          ),
          style: Schema.optionalKey(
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
                  Schema.Literals(['Active', 'Cool', 'Cute', 'Elegant', 'Gorgeous', 'Simple']),
                ),
              ),
            ),
          ),
          labeltheme: Schema.optionalKey(
            Schema.Literals([
              'Comfy',
              'Everyday',
              'Fairy tale',
              'Formal',
              'Goth',
              'Outdoorsy',
              'Party',
              'Sporty',
              'Theatrical',
              'Vacation',
              'Work',
            ]),
          ),
          excludedetails: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/clothing/:clothing',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ clothing: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbsize: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/events',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(Schema.String),
          year: Schema.optionalKey(Schema.String),
          month: Schema.optionalKey(Schema.String),
          day: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fish',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          month: Schema.optionalKey(Schema.String),
          excludedetails: Schema.optionalKey(Schema.String),
          thumbsize: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fish/:fish',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fish: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbsize: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/all',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbsize: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/all/:fossil',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fossil: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbsize: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/groups',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbsize: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/groups/:fossil_group',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fossil_group: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbsize: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/individuals',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbsize: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/individuals/:fossil',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fossil: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbsize: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/furniture',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.optionalKey(
            Schema.Literals(['Housewares', 'Miscellaneous', 'Wall-mounted']),
          ),
          color: Schema.optionalKey(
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
                  Schema.Literals([
                    'Aqua',
                    'Beige',
                    'Black',
                    'Blue',
                    'Brown',
                    'Colorful',
                    'Gray',
                    'Green',
                    'Orange',
                    'Pink',
                    'Purple',
                    'Red',
                    'White',
                    'Yellow',
                  ]),
                ),
              ),
            ),
          ),
          excludedetails: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/furniture/:furniture',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ furniture: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbsize: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/interior',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          color: Schema.optionalKey(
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
                  Schema.Literals([
                    'Aqua',
                    'Beige',
                    'Black',
                    'Blue',
                    'Brown',
                    'Colorful',
                    'Gray',
                    'Green',
                    'Orange',
                    'Pink',
                    'Purple',
                    'Red',
                    'White',
                    'Yellow',
                  ]),
                ),
              ),
            ),
          ),
          excludedetails: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/interior/:item',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ item: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          color: Schema.optionalKey(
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
                  Schema.Literals([
                    'Aqua',
                    'Beige',
                    'Black',
                    'Blue',
                    'Brown',
                    'Colorful',
                    'Gray',
                    'Green',
                    'Orange',
                    'Pink',
                    'Purple',
                    'Red',
                    'White',
                    'Yellow',
                  ]),
                ),
              ),
            ),
          ),
          thumbsize: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/items',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ excludedetails: Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/items/:item',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ item: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbsize: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/photos',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ excludedetails: Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/photos/:item',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ item: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbsize: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/recipes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          material: Schema.optionalKey(Schema.String),
          excludedetails: Schema.optionalKey(Schema.String),
          thumbsize: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/recipes/:item',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ item: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbsize: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/sea',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          month: Schema.optionalKey(Schema.String),
          excludedetails: Schema.optionalKey(Schema.String),
          thumbsize: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/sea/:sea_creature',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sea_creature: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbsize: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/tools',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ excludedetails: Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/tools/:tool',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tool: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbsize: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
