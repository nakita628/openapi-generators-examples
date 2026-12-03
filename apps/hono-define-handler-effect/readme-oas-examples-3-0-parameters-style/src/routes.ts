import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const getCookiesHandler = defineHandler({
  cookie: Schema.toStandardSchemaV1(
    Schema.Struct({
      primitive: Schema.optionalKey(Schema.String),
      array: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
})

export const getCookiesFormNonExplodedHandler = defineHandler({
  cookie: Schema.toStandardSchemaV1(
    Schema.Struct({
      primitive: Schema.optionalKey(Schema.String),
      array: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
})

export const getCookiesFormExplodedHandler = defineHandler({
  cookie: Schema.toStandardSchemaV1(
    Schema.Struct({
      primitive: Schema.optionalKey(Schema.String),
      array: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
})

export const getAnythingHeadersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      primitive: Schema.optionalKey(Schema.String),
      array: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
})

export const getAnythingHeadersSimpleHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      primitive: Schema.optionalKey(Schema.String),
      array: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
})

export const postAnythingHeadersSimpleHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      primitive: Schema.optionalKey(Schema.String),
      array: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
})

export const getAnythingPathPrimitiveArrayObjectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const getAnythingPathMatrixPrimitiveArrayObjectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const postAnythingPathMatrixPrimitiveArrayObjectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const getAnythingPathLabelPrimitiveArrayObjectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const postAnythingPathLabelPrimitiveArrayObjectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const getAnythingPathSimplePrimitiveArrayObjectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const postAnythingPathSimplePrimitiveArrayObjectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const getAnythingQueryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      primitive: Schema.optionalKey(Schema.String),
      array: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
})

export const getAnythingQueryFormHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      primitive: Schema.optionalKey(Schema.String),
      array: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
})

export const postAnythingQueryFormHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      primitive: Schema.optionalKey(Schema.String),
      array: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
})

export const getAnythingQuerySpaceDelimitedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      array: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
})

export const getAnythingQueryPipeDelimitedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      array: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
})

export const getAnythingQueryDeepObjectHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      object: Schema.optionalKey(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
        }),
      ),
    }),
  ),
})

export const postAnythingFormDataHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      primitive: Schema.optionalKey(
        Schema.String.annotate({ description: 'A standard primitive.' }),
      ),
      array: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
})

export const putAnythingFormDataFormHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      primitive: Schema.optionalKey(
        Schema.String.annotate({ description: 'A `form` style, exploded primitive.' }),
      ),
      array: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
})

export const postAnythingFormDataFormHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      primitive: Schema.optionalKey(
        Schema.String.annotate({ description: 'A `form` style, non-exploded primitive.' }),
      ),
      array: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
})

export const postAnythingFormDataSpaceDelimitedHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      array: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
})

export const postAnythingFormDataPipeDelimitedHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      array: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
})

export const postAnythingFormDataDeepObjectHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      primitive: Schema.optionalKey(
        Schema.String.annotate({ description: 'A `deepObject` style, non-exploded primitive.' }),
      ),
      array: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
})
