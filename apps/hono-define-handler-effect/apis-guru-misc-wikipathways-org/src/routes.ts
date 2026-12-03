import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const postCreatePathwayHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      gpml: Schema.String,
      auth: Schema.String,
      username: Schema.String,
      format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
})

export const getFindInteractionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String,
      format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
})

export const getFindPathwaysByLiteratureHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String,
      format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
})

export const getFindPathwaysByTextHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String,
      species: Schema.optionalKey(Schema.String),
      format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
})

export const getFindPathwaysByXrefHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.Unknown)),
      ),
      codes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Unknown)),
        ),
      ),
      format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
})

export const getGetColoredPathwayHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pwId: Schema.String,
      revision: Schema.String,
      graphId: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.Unknown)),
      ),
      color: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.Unknown)),
      ),
      fileType: Schema.String,
      format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
})

export const getGetCurationTagHistoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pwId: Schema.String,
      timestamp: Schema.optionalKey(Schema.String),
      format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
})

export const getGetCurationTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pwId: Schema.String,
      format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
})

export const getGetCurationTagsByNameHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagName: Schema.String,
      format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
})

export const getGetOntologyTermsByPathwayHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pwId: Schema.String,
      format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
})

export const getGetPathwayHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pwId: Schema.String,
      revision: Schema.optionalKey(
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
      format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
})

export const getGetPathwayAsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fileType: Schema.String,
      pwId: Schema.String,
      revision: Schema.optionalKey(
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
      format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
})

export const getGetPathwayHistoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pwId: Schema.String,
      timestamp: Schema.String,
      format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
})

export const getGetPathwayInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pwId: Schema.String,
      format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
})

export const getGetPathwaysByOntologyTermHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      term: Schema.String,
      format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
})

export const getGetPathwaysByParentOntologyTermHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      term: Schema.String,
      format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
})

export const getGetRecentChangesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timestamp: Schema.String,
      format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
})

export const getGetUserByOrcidHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      orcid: Schema.String,
      format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
})

export const getGetXrefListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pwId: Schema.String,
      code: Schema.String,
      format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
})

export const getListOrganismsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
})

export const getListPathwaysHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      organism: Schema.optionalKey(Schema.String),
      format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
})

export const getLoginHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String,
      pass: Schema.String,
      format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
})

export const getRemoveCurationTagHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pwId: Schema.String,
      tagName: Schema.String,
      auth: Schema.String,
      username: Schema.String,
      format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
})

export const getRemoveOntologyTagHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pwId: Schema.String,
      termId: Schema.String,
      auth: Schema.String,
      user: Schema.String,
      format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
})

export const getSaveCurationTagHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pwId: Schema.String,
      tagName: Schema.String,
      text: Schema.String,
      revision: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      auth: Schema.String,
      username: Schema.String,
      format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
})

export const getSaveOntologyTagHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pwId: Schema.String,
      term: Schema.String,
      termId: Schema.String,
      auth: Schema.String,
      user: Schema.String,
      format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
})

export const getUpdatePathwayHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pwId: Schema.String,
      description: Schema.String,
      gpml: Schema.String,
      revision: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      auth: Schema.String,
      username: Schema.String,
      format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
})
