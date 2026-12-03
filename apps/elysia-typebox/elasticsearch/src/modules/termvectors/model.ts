import { t, type UnwrapSchema } from 'elysia'
import {
  GlobalTermvectorsFilterSchema,
  GlobalTermvectorsTermVectorSchema,
  TypesFieldSchema,
  TypesIdSchema,
  TypesIndexNameSchema,
  TypesVersionNumberSchema,
  TypesVersionTypeSchema,
} from '../../components/schemas'

export const TermvectorsModel = {
  termvectorsParams: t.Object({ alias: t.String(), id: t.String() }),
  termvectorsQuery: t.Object({
    fields: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    field_statistics: t.Optional(t.Boolean({ default: true })),
    offsets: t.Optional(t.Boolean({ default: true })),
    payloads: t.Optional(t.Boolean({ default: true })),
    positions: t.Optional(t.Boolean({ default: true })),
    preference: t.Optional(t.String()),
    realtime: t.Optional(t.Boolean({ default: true })),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
    term_statistics: t.Optional(t.Boolean({ default: false })),
    version: t.Optional(t.Number()),
    version_type: t.Optional(
      t.UnionEnum(['internal', 'external', 'external_gte'], { default: undefined }),
    ),
  }),
  termvectorsBody: t.Object({
    doc: t.Optional(
      t.Object(
        {},
        {
          description:
            'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
        },
      ),
    ),
    filter: t.Optional(GlobalTermvectorsFilterSchema),
    per_field_analyzer: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
      }),
    ),
    fields: t.Optional(
      t.Array(TypesFieldSchema, {
        description:
          'A list of fields to include in the statistics.\nIt is used as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
      }),
    ),
    field_statistics: t.Optional(
      t.Boolean({
        description:
          'If `true`, the response includes:\n\n* The document count (how many documents contain this field).\n* The sum of document frequencies (the sum of document frequencies for all terms in this field).\n* The sum of total term frequencies (the sum of total term frequencies of each term in this field).',
        default: true,
      }),
    ),
    offsets: t.Optional(
      t.Boolean({ description: 'If `true`, the response includes term offsets.', default: true }),
    ),
    payloads: t.Optional(
      t.Boolean({ description: 'If `true`, the response includes term payloads.', default: true }),
    ),
    positions: t.Optional(
      t.Boolean({ description: 'If `true`, the response includes term positions.', default: true }),
    ),
    term_statistics: t.Optional(
      t.Boolean({
        description:
          'If `true`, the response includes:\n\n* The total term frequency (how often a term occurs in all documents).\n* The document frequency (the number of documents containing the current term).\n\nBy default these values are not returned since term statistics can have a serious performance impact.',
        default: false,
      }),
    ),
    routing: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-shard-routing',
        },
        description: 'A custom value that is used to route operations to a specific shard.',
      }),
    ),
    version: t.Optional(TypesVersionNumberSchema),
    version_type: t.Optional(TypesVersionTypeSchema),
  }),
  termvectorsResponse200: t.Object({
    found: t.Boolean(),
    _id: t.Optional(TypesIdSchema),
    _index: TypesIndexNameSchema,
    term_vectors: t.Optional(t.Record(t.String(), GlobalTermvectorsTermVectorSchema)),
    took: t.Number(),
    _version: TypesVersionNumberSchema,
  }),
  termvectors1Params: t.Object({ alias: t.String(), id: t.String() }),
  termvectors1Query: t.Object({
    fields: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    field_statistics: t.Optional(t.Boolean({ default: true })),
    offsets: t.Optional(t.Boolean({ default: true })),
    payloads: t.Optional(t.Boolean({ default: true })),
    positions: t.Optional(t.Boolean({ default: true })),
    preference: t.Optional(t.String()),
    realtime: t.Optional(t.Boolean({ default: true })),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
    term_statistics: t.Optional(t.Boolean({ default: false })),
    version: t.Optional(t.Number()),
    version_type: t.Optional(
      t.UnionEnum(['internal', 'external', 'external_gte'], { default: undefined }),
    ),
  }),
  termvectors1Body: t.Object({
    doc: t.Optional(
      t.Object(
        {},
        {
          description:
            'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
        },
      ),
    ),
    filter: t.Optional(GlobalTermvectorsFilterSchema),
    per_field_analyzer: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
      }),
    ),
    fields: t.Optional(
      t.Array(TypesFieldSchema, {
        description:
          'A list of fields to include in the statistics.\nIt is used as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
      }),
    ),
    field_statistics: t.Optional(
      t.Boolean({
        description:
          'If `true`, the response includes:\n\n* The document count (how many documents contain this field).\n* The sum of document frequencies (the sum of document frequencies for all terms in this field).\n* The sum of total term frequencies (the sum of total term frequencies of each term in this field).',
        default: true,
      }),
    ),
    offsets: t.Optional(
      t.Boolean({ description: 'If `true`, the response includes term offsets.', default: true }),
    ),
    payloads: t.Optional(
      t.Boolean({ description: 'If `true`, the response includes term payloads.', default: true }),
    ),
    positions: t.Optional(
      t.Boolean({ description: 'If `true`, the response includes term positions.', default: true }),
    ),
    term_statistics: t.Optional(
      t.Boolean({
        description:
          'If `true`, the response includes:\n\n* The total term frequency (how often a term occurs in all documents).\n* The document frequency (the number of documents containing the current term).\n\nBy default these values are not returned since term statistics can have a serious performance impact.',
        default: false,
      }),
    ),
    routing: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-shard-routing',
        },
        description: 'A custom value that is used to route operations to a specific shard.',
      }),
    ),
    version: t.Optional(TypesVersionNumberSchema),
    version_type: t.Optional(TypesVersionTypeSchema),
  }),
  termvectors1Response200: t.Object({
    found: t.Boolean(),
    _id: t.Optional(TypesIdSchema),
    _index: TypesIndexNameSchema,
    term_vectors: t.Optional(t.Record(t.String(), GlobalTermvectorsTermVectorSchema)),
    took: t.Number(),
    _version: TypesVersionNumberSchema,
  }),
  termvectors2Params: t.Object({ alias: t.String() }),
  termvectors2Query: t.Object({
    fields: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    field_statistics: t.Optional(t.Boolean({ default: true })),
    offsets: t.Optional(t.Boolean({ default: true })),
    payloads: t.Optional(t.Boolean({ default: true })),
    positions: t.Optional(t.Boolean({ default: true })),
    preference: t.Optional(t.String()),
    realtime: t.Optional(t.Boolean({ default: true })),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
    term_statistics: t.Optional(t.Boolean({ default: false })),
    version: t.Optional(t.Number()),
    version_type: t.Optional(
      t.UnionEnum(['internal', 'external', 'external_gte'], { default: undefined }),
    ),
  }),
  termvectors2Body: t.Object({
    doc: t.Optional(
      t.Object(
        {},
        {
          description:
            'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
        },
      ),
    ),
    filter: t.Optional(GlobalTermvectorsFilterSchema),
    per_field_analyzer: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
      }),
    ),
    fields: t.Optional(
      t.Array(TypesFieldSchema, {
        description:
          'A list of fields to include in the statistics.\nIt is used as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
      }),
    ),
    field_statistics: t.Optional(
      t.Boolean({
        description:
          'If `true`, the response includes:\n\n* The document count (how many documents contain this field).\n* The sum of document frequencies (the sum of document frequencies for all terms in this field).\n* The sum of total term frequencies (the sum of total term frequencies of each term in this field).',
        default: true,
      }),
    ),
    offsets: t.Optional(
      t.Boolean({ description: 'If `true`, the response includes term offsets.', default: true }),
    ),
    payloads: t.Optional(
      t.Boolean({ description: 'If `true`, the response includes term payloads.', default: true }),
    ),
    positions: t.Optional(
      t.Boolean({ description: 'If `true`, the response includes term positions.', default: true }),
    ),
    term_statistics: t.Optional(
      t.Boolean({
        description:
          'If `true`, the response includes:\n\n* The total term frequency (how often a term occurs in all documents).\n* The document frequency (the number of documents containing the current term).\n\nBy default these values are not returned since term statistics can have a serious performance impact.',
        default: false,
      }),
    ),
    routing: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-shard-routing',
        },
        description: 'A custom value that is used to route operations to a specific shard.',
      }),
    ),
    version: t.Optional(TypesVersionNumberSchema),
    version_type: t.Optional(TypesVersionTypeSchema),
  }),
  termvectors2Response200: t.Object({
    found: t.Boolean(),
    _id: t.Optional(TypesIdSchema),
    _index: TypesIndexNameSchema,
    term_vectors: t.Optional(t.Record(t.String(), GlobalTermvectorsTermVectorSchema)),
    took: t.Number(),
    _version: TypesVersionNumberSchema,
  }),
  termvectors3Params: t.Object({ alias: t.String() }),
  termvectors3Query: t.Object({
    fields: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    field_statistics: t.Optional(t.Boolean({ default: true })),
    offsets: t.Optional(t.Boolean({ default: true })),
    payloads: t.Optional(t.Boolean({ default: true })),
    positions: t.Optional(t.Boolean({ default: true })),
    preference: t.Optional(t.String()),
    realtime: t.Optional(t.Boolean({ default: true })),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
    term_statistics: t.Optional(t.Boolean({ default: false })),
    version: t.Optional(t.Number()),
    version_type: t.Optional(
      t.UnionEnum(['internal', 'external', 'external_gte'], { default: undefined }),
    ),
  }),
  termvectors3Body: t.Object({
    doc: t.Optional(
      t.Object(
        {},
        {
          description:
            'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
        },
      ),
    ),
    filter: t.Optional(GlobalTermvectorsFilterSchema),
    per_field_analyzer: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
      }),
    ),
    fields: t.Optional(
      t.Array(TypesFieldSchema, {
        description:
          'A list of fields to include in the statistics.\nIt is used as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
      }),
    ),
    field_statistics: t.Optional(
      t.Boolean({
        description:
          'If `true`, the response includes:\n\n* The document count (how many documents contain this field).\n* The sum of document frequencies (the sum of document frequencies for all terms in this field).\n* The sum of total term frequencies (the sum of total term frequencies of each term in this field).',
        default: true,
      }),
    ),
    offsets: t.Optional(
      t.Boolean({ description: 'If `true`, the response includes term offsets.', default: true }),
    ),
    payloads: t.Optional(
      t.Boolean({ description: 'If `true`, the response includes term payloads.', default: true }),
    ),
    positions: t.Optional(
      t.Boolean({ description: 'If `true`, the response includes term positions.', default: true }),
    ),
    term_statistics: t.Optional(
      t.Boolean({
        description:
          'If `true`, the response includes:\n\n* The total term frequency (how often a term occurs in all documents).\n* The document frequency (the number of documents containing the current term).\n\nBy default these values are not returned since term statistics can have a serious performance impact.',
        default: false,
      }),
    ),
    routing: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-shard-routing',
        },
        description: 'A custom value that is used to route operations to a specific shard.',
      }),
    ),
    version: t.Optional(TypesVersionNumberSchema),
    version_type: t.Optional(TypesVersionTypeSchema),
  }),
  termvectors3Response200: t.Object({
    found: t.Boolean(),
    _id: t.Optional(TypesIdSchema),
    _index: TypesIndexNameSchema,
    term_vectors: t.Optional(t.Record(t.String(), GlobalTermvectorsTermVectorSchema)),
    took: t.Number(),
    _version: TypesVersionNumberSchema,
  }),
} as const

export type TermvectorsModel = {
  [k in keyof typeof TermvectorsModel]: UnwrapSchema<(typeof TermvectorsModel)[k]>
}
