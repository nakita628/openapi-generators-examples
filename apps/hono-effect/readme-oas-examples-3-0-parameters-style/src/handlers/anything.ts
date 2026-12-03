import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const anythingHandler = new Hono()
  .get(
    '/anything/headers',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.optionalKey(Schema.String),
          array: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          object: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/headers/simple',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.optionalKey(Schema.String),
          array: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          object: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/headers/simple',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.optionalKey(Schema.String),
          array: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          object: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/path/:primitive/:array/:object',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.String,
          array: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          object: Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/path/matrix/:primitive/:array/:object',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.String,
          array: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          object: Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/path/matrix/:primitive/:array/:object',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.String,
          array: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          object: Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/path/label/:primitive/:array/:object',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.String,
          array: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          object: Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/path/label/:primitive/:array/:object',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.String,
          array: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          object: Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/path/simple/:primitive/:array/:object',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.String,
          array: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          object: Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/path/simple/:primitive/:array/:object',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.String,
          array: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          object: Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/query',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.optionalKey(Schema.String),
          array: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          object: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/query/form',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.optionalKey(Schema.String),
          array: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          object: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/query/form',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.optionalKey(Schema.String),
          array: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          object: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/query/spaceDelimited',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          array: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          object: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/query/pipeDelimited',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          array: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          object: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/query/deepObject',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/form-data',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.optionalKey(
            Schema.String.annotate({ description: 'A standard primitive.' }),
          ),
          array: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ description: 'A standard array.' }),
          ),
          object: Schema.optionalKey(
            Schema.Struct({
              foo: Schema.optionalKey(Schema.String),
              bar: Schema.optionalKey(Schema.String),
            }).annotate({ description: 'A standard object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/anything/form-data/form',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.optionalKey(
            Schema.String.annotate({ description: 'A `form` style, exploded primitive.' }),
          ),
          array: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ description: 'A `form` style, exploded array.' }),
          ),
          object: Schema.optionalKey(
            Schema.Struct({
              foo: Schema.optionalKey(Schema.String),
              bar: Schema.optionalKey(Schema.String),
            }).annotate({ description: 'A `form` style, exploded object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/form-data/form',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.optionalKey(
            Schema.String.annotate({ description: 'A `form` style, non-exploded primitive.' }),
          ),
          array: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ description: 'A `form` style, non-exploded array.' }),
          ),
          object: Schema.optionalKey(
            Schema.Struct({
              foo: Schema.optionalKey(Schema.String),
              bar: Schema.optionalKey(Schema.String),
            }).annotate({ description: 'A `form` style, non-exploded object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/form-data/spaceDelimited',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          array: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ description: 'A `spaceDelimited` style, non-exploded array.' }),
          ),
          object: Schema.optionalKey(
            Schema.Struct({
              foo: Schema.optionalKey(Schema.String),
              bar: Schema.optionalKey(Schema.String),
            }).annotate({
              description:
                'A `spaceDelimited` style, non-exploded object.\n\n>⚠️ This is currently unsupported.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/form-data/pipeDelimited',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          array: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ description: 'A `pipeDelimited` style, non-exploded array.' }),
          ),
          object: Schema.optionalKey(
            Schema.Struct({
              foo: Schema.optionalKey(Schema.String),
              bar: Schema.optionalKey(Schema.String),
            }).annotate({
              description:
                'A `pipeDelimited` style, non-exploded object.\n\n>⚠️ This is currently unsupported.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/form-data/deepObject',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A `deepObject` style, non-exploded primitive.',
            }),
          ),
          array: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ description: 'A `deepObject` style, non-exploded array.' }),
          ),
          object: Schema.optionalKey(
            Schema.Struct({
              foo: Schema.optionalKey(Schema.String),
              bar: Schema.optionalKey(Schema.String),
            }).annotate({ description: 'A `deepObject` style, non-exploded object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
