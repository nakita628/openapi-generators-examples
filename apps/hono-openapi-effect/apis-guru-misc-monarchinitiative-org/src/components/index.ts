import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const APageOfResultsSchema = Schema.Struct({
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of this page of results' }),
  ),
  pages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of pages of results',
    }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of items per page of results',
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Total number of results' }),
  ),
}).annotate({ identifier: 'A_page_of_results' })

export type APageOfResults = Schema.Schema.Type<typeof APageOfResultsSchema>

export const AbstractPropertyValueSchema = Schema.Struct({
  pred: Schema.optionalKey(Schema.String.annotate({ description: 'predicate (attribute) part' })),
  val: Schema.optionalKey(Schema.String.annotate({ description: 'value part' })),
  xrefs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Xrefs provenance for property-value' }),
  ),
}).annotate({ identifier: 'AbstractPropertyValue' })

export type AbstractPropertyValue = Schema.Schema.Type<typeof AbstractPropertyValueSchema>

export const NamedObjectCoreSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Type of object' })),
  ),
  id: Schema.String.annotate({ description: 'ID or CURIE e.g. MGI:1201606' }),
  iri: Schema.optionalKey(Schema.String.annotate({ description: 'IRI' })),
  label: Schema.optionalKey(Schema.String.annotate({ description: 'RDFS Label' })),
}).annotate({ identifier: 'NamedObjectCore' })

export type NamedObjectCore = Schema.Schema.Type<typeof NamedObjectCoreSchema>

export const SynonymPropertyValueSchema = (() => {
  const M0 = AbstractPropertyValueSchema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'SynonymPropertyValue' })

export type SynonymPropertyValue = Schema.Schema.Type<typeof SynonymPropertyValueSchema>

export const NamedObjectSchema = (() => {
  const M0 = NamedObjectCoreSchema
  const M1 = Schema.Struct({
    consider: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({
          description: 'Potential replacement object (if named object is obsoleted)',
        }),
      ),
    ),
    deprecated: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'True if the node is deprecated/obsoleted.' }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Descriptive text for the entity. For ontology classes, this will be a definition.',
      }),
    ),
    replaced_by: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({
          description: 'Direct 1:1 replacement (if named object is obsoleted)',
        }),
      ),
    ),
    synonyms: Schema.optionalKey(
      Schema.Array(SynonymPropertyValueSchema).annotate({
        description: 'list of synonyms or alternate labels',
      }),
    ),
    types: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ description: 'Type of object (direct)' })),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'NamedObject' })

export type NamedObject = Schema.Schema.Type<typeof NamedObjectSchema>

export const RelationSchema = (() => {
  const M0 = NamedObjectSchema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'Relation' })

export type Relation = Schema.Schema.Type<typeof RelationSchema>

export const AnnotationExtensionSchema = Schema.Struct({
  filler: Schema.optionalKey(
    NamedObjectSchema.annotate({
      description: 'Extension interpreted as OWL expression (r1 some r2 some .. some filler).',
    }),
  ),
  relation_chain: Schema.optionalKey(
    Schema.Array(RelationSchema).annotate({
      description: 'Relationship type. If more than one value, interpreted as chain',
    }),
  ),
}).annotate({ identifier: 'AnnotationExtension' })

export type AnnotationExtension = Schema.Schema.Type<typeof AnnotationExtensionSchema>

export const EdgeSchema = Schema.Struct({
  meta: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'metadata about the Edge' })),
  obj: Schema.optionalKey(Schema.String.annotate({ description: 'Object (target) Node ID' })),
  pred: Schema.optionalKey(Schema.String.annotate({ description: 'Predicate (relation) ID' })),
  sub: Schema.optionalKey(Schema.String.annotate({ description: 'Subject (source) Node ID' })),
}).annotate({ identifier: 'Edge' })

export type Edge = Schema.Schema.Type<typeof EdgeSchema>

export const NodeSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'ID or CURIE e.g. MGI:1201606' }),
  label: Schema.optionalKey(Schema.String.annotate({ description: 'RDFS Label' })),
}).annotate({ identifier: 'Node' })

export type Node = Schema.Schema.Type<typeof NodeSchema>

export const GraphSchema = Schema.Struct({
  edges: Schema.optionalKey(
    Schema.Array(EdgeSchema).annotate({ description: 'All edges in graph' }),
  ),
  nodes: Schema.optionalKey(
    Schema.Array(NodeSchema).annotate({ description: 'All nodes in graph' }),
  ),
}).annotate({ identifier: 'Graph' })

export type Graph = Schema.Schema.Type<typeof GraphSchema>

export const EntityReferenceSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'ID or CURIE e.g. MGI:1201606' })),
  label: Schema.optionalKey(Schema.String.annotate({ description: 'RDFS Label' })),
}).annotate({ identifier: 'EntityReference' })

export type EntityReference = Schema.Schema.Type<typeof EntityReferenceSchema>

export const TaxonSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'CURIE ID, e.g. NCBITaxon:9606' })),
  label: Schema.optionalKey(Schema.String.annotate({ description: 'RDFS Label' })),
}).annotate({ identifier: 'Taxon' })

export type Taxon = Schema.Schema.Type<typeof TaxonSchema>

export const BioObjectCoreSchema = (() => {
  const M0 = NamedObjectCoreSchema
  const M1 = Schema.Struct({
    taxon: Schema.optionalKey(
      TaxonSchema.annotate({ description: 'Taxon to which the object belongs' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'BioObjectCore' })

export type BioObjectCore = Schema.Schema.Type<typeof BioObjectCoreSchema>

export const RelationRefSchema = (() => {
  const M0 = NamedObjectCoreSchema
  const M1 = Schema.Struct({
    inverse: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'is relation inverted',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'RelationRef' })

export type RelationRef = Schema.Schema.Type<typeof RelationRefSchema>

export const AssociationSchema = Schema.Struct({
  evidence_graph: Schema.optionalKey(
    GraphSchema.annotate({
      description:
        'An indirect association is a join between two or more direct assocations, e.g. gene to disease via ortholog. We record the full set of associations as a graph object',
    }),
  ),
  evidence_types: Schema.optionalKey(
    Schema.Array(EntityReferenceSchema).annotate({ description: 'Evidence types (ECO classes)' }),
  ),
  id: Schema.String.annotate({ description: 'Association/annotation unique ID' }),
  negated: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if association is negated' }),
  ),
  object: BioObjectCoreSchema.annotate({
    description: 'Object (sensu RDF), aka target, e.g. HP:0000448, MP:0002109, DOID:14330',
  }),
  object_eq: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Equivalent identifiers to object node' }),
  ),
  object_extensions: Schema.optionalKey(
    Schema.Array(
      AnnotationExtensionSchema.annotate({
        description:
          'Additional properties of the object in the context of this association. See http://www.biomedcentral.com/1471-2105/15/155',
      }),
    ),
  ),
  provided_by: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Provider of association, e.g. Orphanet, ClinVar',
    }),
  ),
  publications: Schema.optionalKey(
    Schema.Array(EntityReferenceSchema).annotate({
      description: 'Publications supporting association, extracted from evidence graph',
    }),
  ),
  qualifiers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Qualifier on the association' }),
  ),
  relation: RelationRefSchema.annotate({
    description: 'Relationship type connecting subject and object',
  }),
  slim: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Objects mapped to a slim' }),
  ),
  subject: BioObjectCoreSchema.annotate({
    description: 'Subject of association (what it is about), e.g. ClinVar:nnn, MGI:1201606',
  }),
  subject_eq: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Equivalent identifiers to subject node' }),
  ),
  subject_extensions: Schema.optionalKey(
    Schema.Array(
      AnnotationExtensionSchema.annotate({
        description: 'Additional properties of the subject in the context of this association.',
      }),
    ),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type of association, e.g. gene-phenotype' }),
  ),
}).annotate({ identifier: 'Association' })

export type Association = Schema.Schema.Type<typeof AssociationSchema>

export const SearchResultSchema = Schema.Struct({
  docs: Schema.optionalKey(Schema.Array(Schema.Struct({})).annotate({ description: 'solr docs' })),
  facet_counts: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Mapping between field names and association counts',
    }),
  ),
  highlighting: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Mapping between id and solr highlight' }),
  ),
  numFound: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'total number of associations matching query',
    }),
  ),
}).annotate({ identifier: 'SearchResult' })

export type SearchResult = Schema.Schema.Type<typeof SearchResultSchema>

export const CompactAssociationSetSchema = Schema.Struct({
  objects: Schema.Array(Schema.String).annotate({
    description:
      'List of O, for a given (S,R) pair, yielding (S,R,O) triples. E.g. list of MPs for (MGI:nnn, has_phenotype)',
  }),
  relation: Schema.String.annotate({
    description: 'Relationship type connecting subject and object list',
  }),
  subject: Schema.String.annotate({
    description: 'Subject of association (what it is about), e.g. MGI:1201606',
  }),
}).annotate({ identifier: 'CompactAssociationSet' })

export type CompactAssociationSet = Schema.Schema.Type<typeof CompactAssociationSetSchema>

export const AssociationResultsSchema = (() => {
  const M0 = SearchResultSchema
  const M1 = Schema.Struct({
    associations: Schema.optionalKey(
      Schema.Array(AssociationSchema).annotate({
        description: 'Complete representation of full association object, plus evidence',
      }),
    ),
    compact_associations: Schema.optionalKey(
      Schema.Array(CompactAssociationSetSchema).annotate({
        description:
          'Compact representation in which objects (e.g. phenotypes) are collected for subject-predicate pairs',
      }),
    ),
    objects: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'List of distinct objects used' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'AssociationResults' })

export type AssociationResults = Schema.Schema.Type<typeof AssociationResultsSchema>

export const AutocompleteResultSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'node categories' }),
  ),
  equivalent_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Equivalent IDs' }),
  ),
  has_highlight: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if highlight can be interpreted as html, else False',
    }),
  ),
  highlight: Schema.optionalKey(Schema.String.annotate({ description: 'solr highlight' })),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'curie formatted id' })),
  label: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'primary label (rdfs:label)' }),
  ),
  match: Schema.optionalKey(
    Schema.String.annotate({
      description: 'matched part of document (may be primary label, synonym, id, etc)',
    }),
  ),
  taxon: Schema.optionalKey(Schema.String.annotate({ description: 'taxon as NCBITaxon curie' })),
  taxon_label: Schema.optionalKey(Schema.String.annotate({ description: 'taxon label' })),
}).annotate({ identifier: 'AutocompleteResult' })

export type AutocompleteResult = Schema.Schema.Type<typeof AutocompleteResultSchema>

export const AutocompleteResultsSchema = Schema.Struct({
  docs: Schema.optionalKey(
    Schema.Array(AutocompleteResultSchema).annotate({
      description: 'list of AutocompleteResult docs',
    }),
  ),
}).annotate({ identifier: 'AutocompleteResults' })

export type AutocompleteResults = Schema.Schema.Type<typeof AutocompleteResultsSchema>

export const BioObjectSchema = (() => {
  const M0 = NamedObjectSchema
  const M1 = Schema.Struct({
    association_counts: Schema.optionalKey(
      Schema.Struct({}).annotate({ description: 'association counts' }),
    ),
    taxon: Schema.optionalKey(
      TaxonSchema.annotate({ description: 'Taxon to which the object belongs' }),
    ),
    xrefs: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Database cross-references. These are usually CURIEs, but may also be URLs. E.g. ENSEMBL:ENSG00000099940 ',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'BioObject' })

export type BioObject = Schema.Schema.Type<typeof BioObjectSchema>

export const CompareInputSchema = Schema.Struct({
  query_ids: Schema.optionalKey(
    Schema.Array(
      Schema.Array(Schema.String.annotate({ description: 'curie formatted id' })).annotate({
        description: 'list of ids',
      }),
    ).annotate({ description: 'list of query profiles' }),
  ),
  reference_ids: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'curie formatted id' })).annotate({
      description: 'list of ids',
    }),
  ),
}).annotate({ identifier: 'CompareInput' })

export type CompareInput = Schema.Schema.Type<typeof CompareInputSchema>

export const D2PAssociationSchema = (() => {
  const M0 = AssociationSchema
  const M1 = Schema.Struct({
    frequency: Schema.optionalKey(
      EntityReferenceSchema.annotate({
        description: 'Frequency of phenotype in patients with disease',
      }),
    ),
    onset: Schema.optionalKey(
      EntityReferenceSchema.annotate({ description: 'Onset of phenotype in disease process' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'D2PAssociation' })

export type D2PAssociation = Schema.Schema.Type<typeof D2PAssociationSchema>

export const D2PAssociationResultsSchema = (() => {
  const M0 = SearchResultSchema
  const M1 = Schema.Struct({
    associations: Schema.optionalKey(
      Schema.Array(D2PAssociationSchema).annotate({
        description:
          'Complete representation of full disease to phenotype association, plus evidence',
      }),
    ),
    compact_associations: Schema.optionalKey(
      Schema.Array(CompactAssociationSetSchema).annotate({
        description:
          'Compact representation in which objects (e.g. phenotypes) are collected for subject-predicate pairs',
      }),
    ),
    objects: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'List of distinct objects used' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'D2PAssociationResults' })

export type D2PAssociationResults = Schema.Schema.Type<typeof D2PAssociationResultsSchema>

export const TokenSchema = Schema.Struct({
  categories: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'entity categories' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The CURIE for the entity or token' }),
  ),
  terms: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: 'terms' })),
}).annotate({ identifier: 'Token' })

export type Token = Schema.Schema.Type<typeof TokenSchema>

export const SpanSchema = Schema.Struct({
  end: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'end of span text relative to content',
    }),
  ),
  start: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'start of span text relative to content',
    }),
  ),
  text: Schema.optionalKey(Schema.String.annotate({ description: 'span text' })),
  token: Schema.optionalKey(
    Schema.Array(TokenSchema).annotate({
      description: 'A token or entity extracted from the span text',
    }),
  ),
}).annotate({ identifier: 'Span' })

export type Span = Schema.Schema.Type<typeof SpanSchema>

export const EntityAnnotationResultSchema = Schema.Struct({
  content: Schema.String.pipe(
    Schema.withDecodingDefault(
      Effect.succeed('The content from which the entities are extracted from'),
    ),
  ),
  spans: Schema.optionalKey(
    Schema.Array(SpanSchema).annotate({ description: 'A marked-up span of text' }),
  ),
}).annotate({ identifier: 'EntityAnnotationResult' })

export type EntityAnnotationResult = Schema.Schema.Type<typeof EntityAnnotationResultSchema>

export const FeatureSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'curie formatted id' })),
  isPresent: Schema.optionalKey(Schema.Boolean.annotate({ description: 'is the feature present' })),
  label: Schema.optionalKey(Schema.String.annotate({ description: 'curie formatted id' })),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'feature type (only phenotype supported)' }),
  ),
}).annotate({ identifier: 'Feature' })

export type Feature = Schema.Schema.Type<typeof FeatureSchema>

export const IcNodeSchema = (() => {
  const M0 = NodeSchema
  const M1 = Schema.Struct({
    IC: Schema.optionalKey(Schema.Number.annotate({ description: 'Information content' })),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'IcNode' })

export type IcNode = Schema.Schema.Type<typeof IcNodeSchema>

export const LayAutocompleteSchema = Schema.Struct({
  highlight: Schema.optionalKey(Schema.String.annotate({ description: 'solr highlight' })),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'curie formatted id' })),
  label: Schema.optionalKey(Schema.String.annotate({ description: 'primary label (rdfs:label)' })),
  matched_synonym: Schema.optionalKey(Schema.String.annotate({ description: 'matched synonym' })),
}).annotate({ identifier: 'LayAutocomplete' })

export type LayAutocomplete = Schema.Schema.Type<typeof LayAutocompleteSchema>

export const LayResultsSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(LayAutocompleteSchema).annotate({
      description: 'list of AutocompleteResult docs',
    }),
  ),
}).annotate({ identifier: 'LayResults' })

export type LayResults = Schema.Schema.Type<typeof LayResultsSchema>

export const VariantSetSchema = Schema.Struct({
  body: Schema.String.annotate({ description: 'Article content' }),
  category: Schema.optionalKey(Schema.String),
  category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The unique identifier of a variant set',
    }),
  ),
  pub_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  title: Schema.String.annotate({ description: 'Article title' }),
}).annotate({ identifier: 'variant_set' })

export type VariantSet = Schema.Schema.Type<typeof VariantSetSchema>

export const PageOfVariantSetsSchema = (() => {
  const M0 = APageOfResultsSchema
  const M1 = Schema.Struct({ items: Schema.optionalKey(Schema.Array(VariantSetSchema)) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'Page_of_variant_sets' })

export type PageOfVariantSets = Schema.Schema.Type<typeof PageOfVariantSetsSchema>

export const PairwiseMatchSchema = Schema.Struct({
  lcs: Schema.optionalKey(IcNodeSchema.annotate({ description: 'lowest common subsumer' })),
  match: Schema.optionalKey(IcNodeSchema.annotate({ description: 'match id' })),
  reference: Schema.optionalKey(IcNodeSchema.annotate({ description: 'reference id' })),
}).annotate({ identifier: 'PairwiseMatch' })

export type PairwiseMatch = Schema.Schema.Type<typeof PairwiseMatchSchema>

export const SeqSchema = (() => {
  const M0 = BioObjectSchema
  const M1 = Schema.Struct({
    alphabet: Schema.optionalKey(Schema.String.annotate({ description: 'one of: DNA, RNA or AA' })),
    md5checksum: Schema.optionalKey(Schema.String.annotate({ description: 'checksum' })),
    residues: Schema.optionalKey(
      Schema.String.annotate({ description: 'string representing sequence of residues' }),
    ),
    seqlen: Schema.optionalKey(Schema.String.annotate({ description: 'length of sequence' })),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'Seq' })

export type Seq = Schema.Schema.Type<typeof SeqSchema>

export const SequencePositionSchema = Schema.Struct({
  position: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  reference: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'SequencePosition' })

export type SequencePosition = Schema.Schema.Type<typeof SequencePositionSchema>

export const SequenceLocationSchema = (() => {
  const M0 = BioObjectSchema
  const M1 = Schema.Struct({
    end: Schema.optionalKey(SequencePositionSchema),
    phase: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    start: Schema.optionalKey(SequencePositionSchema),
    strand: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: "Strand direction: 1=='+', -1=='-', 0 or null infers unknown.",
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'SequenceLocation' })

export type SequenceLocation = Schema.Schema.Type<typeof SequenceLocationSchema>

export const SequenceFeatureSchema = (() => {
  const M0 = BioObjectSchema
  const M1 = Schema.Struct({
    homology_associations: Schema.optionalKey(Schema.Array(AssociationSchema)),
    locations: Schema.optionalKey(Schema.Array(SequenceLocationSchema)),
    seq: Schema.optionalKey(SeqSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'SequenceFeature' })

export type SequenceFeature = Schema.Schema.Type<typeof SequenceFeatureSchema>

export const TypedNodeSchema = (() => {
  const M0 = NodeSchema
  const M1 = Schema.Struct({
    taxon: Schema.optionalKey(NodeSchema.annotate({ description: 'taxon' })),
    type: Schema.optionalKey(
      Schema.String.annotate({ description: 'node type (eg phenotype, disease)' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'TypedNode' })

export type TypedNode = Schema.Schema.Type<typeof TypedNodeSchema>

export const SimMatchSchema = (() => {
  const M0 = TypedNodeSchema
  const M1 = Schema.Struct({
    pairwise_match: Schema.optionalKey(
      Schema.Array(PairwiseMatchSchema.annotate({ description: 'list of pairwise matches' })),
    ),
    rank: Schema.optionalKey(Schema.String.annotate({ description: 'rank' })),
    score: Schema.optionalKey(Schema.Number.annotate({ description: 'sim score' })),
    significance: Schema.optionalKey(Schema.String.annotate({ description: 'p-value' })),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'SimMatch' })

export type SimMatch = Schema.Schema.Type<typeof SimMatchSchema>

export const SimMetadataSchema = Schema.Struct({
  max_max_ic: Schema.optionalKey(Schema.Number.annotate({ description: 'max IC' })),
}).annotate({ identifier: 'SimMetadata' })

export type SimMetadata = Schema.Schema.Type<typeof SimMetadataSchema>

export const SimQuerySchema = Schema.Struct({
  ids: Schema.optionalKey(Schema.Array(NodeSchema.annotate({ description: 'list of ids' }))),
  negated_ids: Schema.optionalKey(
    Schema.Array(NodeSchema.annotate({ description: 'list of ids' })),
  ),
  reference: Schema.optionalKey(
    TypedNodeSchema.annotate({ description: 'reference individual or class (eg gene, disease)' }),
  ),
  target_ids: Schema.optionalKey(
    Schema.Array(Schema.Array(NodeSchema.annotate({ description: 'query ids' }))),
  ),
  unresolved_ids: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'curie formatted id' })).annotate({
      description: 'list of unresolved ids',
    }),
  ),
}).annotate({ identifier: 'SimQuery' })

export type SimQuery = Schema.Schema.Type<typeof SimQuerySchema>

export const SimResultSchema = Schema.Struct({
  matches: Schema.optionalKey(
    Schema.Array(SimMatchSchema.annotate({ description: 'list of matches' })),
  ),
  metadata: Schema.optionalKey(SimMetadataSchema),
  query: Schema.optionalKey(SimQuerySchema),
}).annotate({ identifier: 'SimResult' })

export type SimResult = Schema.Schema.Type<typeof SimResultSchema>

export const SufficiencyOutputSchema = Schema.Struct({
  categorical_score: Schema.optionalKey(
    Schema.Number.annotate({ description: 'categorical score' }),
  ),
  scaled_score: Schema.optionalKey(Schema.Number.annotate({ description: 'scaled score' })),
  simple_score: Schema.optionalKey(Schema.Number.annotate({ description: 'simple score' })),
}).annotate({ identifier: 'SufficiencyOutput' })

export type SufficiencyOutput = Schema.Schema.Type<typeof SufficiencyOutputSchema>

export const SufficiencyPostInputSchema = Schema.Struct({
  features: Schema.optionalKey(
    Schema.Array(FeatureSchema).annotate({ description: 'list of features' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'curie formatted id' })),
}).annotate({ identifier: 'SufficiencyPostInput' })

export type SufficiencyPostInput = Schema.Schema.Type<typeof SufficiencyPostInputSchema>

export const MmeSchema = Schema.Struct({}).annotate({ identifier: 'mme' })

export type Mme = Schema.Schema.Type<typeof MmeSchema>

export const MmeRequestBody = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(MmeSchema)) } },
  required: true,
}
export const VariantSetRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(VariantSetSchema)) },
  },
  required: true,
}

export const AmbiguousPrefixResponse = { description: 'Error handler to handle AmbiguousPrefix' }
export const InvalidSyntaxResponse = { description: 'Error handler to handle InvalidSyntax' }
export const MaskErrorResponse = { description: 'When any error occurs on mask' }
export const NoContractionResponse = { description: 'Error handler to handle NoContraction' }
export const NoExpansionResponse = { description: 'Error handler to handle NoExpansion' }
export const NoPrefixResponse = { description: 'Error handler to handle NoPrefix' }
export const NoResultFoundResponse = { description: '' }
export const NoResultFoundExceptionResponse = {
  description: 'Error handler to handle NoResultFoundException',
}
export const ParseErrorResponse = { description: "When a mask can't be parsed" }
export const RouteNotImplementedExceptionResponse = {
  description: 'Error handler to handle RouteNotImplementedException',
}
export const UnhandledExceptionResponse = {
  description: 'Error handler to handle UnhandledException',
}
export const UnrecognizedBioentityTypeExceptionResponse = {
  description: 'Error handler to handle UnrecognizedBioentityTypeException',
}
