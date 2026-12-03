import { Type, type Static } from 'typebox'

export const APageOfResultsSchema = Type.Object({
  page: Type.Optional(Type.Integer({ description: 'Number of this page of results' })),
  pages: Type.Optional(Type.Integer({ description: 'Total number of pages of results' })),
  per_page: Type.Optional(Type.Integer({ description: 'Number of items per page of results' })),
  total: Type.Optional(Type.Integer({ description: 'Total number of results' })),
})

export type APageOfResults = Static<typeof APageOfResultsSchema>

export const AbstractPropertyValueSchema = Type.Object({
  pred: Type.Optional(Type.String({ description: 'predicate (attribute) part' })),
  val: Type.Optional(Type.String({ description: 'value part' })),
  xrefs: Type.Optional(
    Type.Array(Type.String(), { description: 'Xrefs provenance for property-value' }),
  ),
})

export type AbstractPropertyValue = Static<typeof AbstractPropertyValueSchema>

export const NamedObjectCoreSchema = Type.Object({
  category: Type.Optional(Type.Array(Type.String({ description: 'Type of object' }))),
  id: Type.String({ description: 'ID or CURIE e.g. MGI:1201606' }),
  iri: Type.Optional(Type.String({ description: 'IRI' })),
  label: Type.Optional(Type.String({ description: 'RDFS Label' })),
})

export type NamedObjectCore = Static<typeof NamedObjectCoreSchema>

export const SynonymPropertyValueSchema = Type.Intersect([
  AbstractPropertyValueSchema,
  Type.Object({}),
])

export type SynonymPropertyValue = Static<typeof SynonymPropertyValueSchema>

export const NamedObjectSchema = Type.Intersect([
  NamedObjectCoreSchema,
  Type.Object({
    consider: Type.Optional(
      Type.Array(
        Type.String({ description: 'Potential replacement object (if named object is obsoleted)' }),
      ),
    ),
    deprecated: Type.Optional(
      Type.Boolean({ description: 'True if the node is deprecated/obsoleted.' }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Descriptive text for the entity. For ontology classes, this will be a definition.',
      }),
    ),
    replaced_by: Type.Optional(
      Type.Array(
        Type.String({ description: 'Direct 1:1 replacement (if named object is obsoleted)' }),
      ),
    ),
    synonyms: Type.Optional(
      Type.Array(SynonymPropertyValueSchema, {
        description: 'list of synonyms or alternate labels',
      }),
    ),
    types: Type.Optional(Type.Array(Type.String({ description: 'Type of object (direct)' }))),
  }),
])

export type NamedObject = Static<typeof NamedObjectSchema>

export const RelationSchema = Type.Intersect([NamedObjectSchema, Type.Object({})])

export type Relation = Static<typeof RelationSchema>

export const AnnotationExtensionSchema = Type.Object({
  filler: Type.Optional(NamedObjectSchema),
  relation_chain: Type.Optional(
    Type.Array(RelationSchema, {
      description: 'Relationship type. If more than one value, interpreted as chain',
    }),
  ),
})

export type AnnotationExtension = Static<typeof AnnotationExtensionSchema>

export const EdgeSchema = Type.Object({
  meta: Type.Optional(Type.Object({}, { description: 'metadata about the Edge' })),
  obj: Type.Optional(Type.String({ description: 'Object (target) Node ID' })),
  pred: Type.Optional(Type.String({ description: 'Predicate (relation) ID' })),
  sub: Type.Optional(Type.String({ description: 'Subject (source) Node ID' })),
})

export type Edge = Static<typeof EdgeSchema>

export const NodeSchema = Type.Object({
  id: Type.String({ description: 'ID or CURIE e.g. MGI:1201606' }),
  label: Type.Optional(Type.String({ description: 'RDFS Label' })),
})

export type Node = Static<typeof NodeSchema>

export const GraphSchema = Type.Object({
  edges: Type.Optional(Type.Array(EdgeSchema, { description: 'All edges in graph' })),
  nodes: Type.Optional(Type.Array(NodeSchema, { description: 'All nodes in graph' })),
})

export type Graph = Static<typeof GraphSchema>

export const EntityReferenceSchema = Type.Object({
  id: Type.Optional(Type.String({ description: 'ID or CURIE e.g. MGI:1201606' })),
  label: Type.Optional(Type.String({ description: 'RDFS Label' })),
})

export type EntityReference = Static<typeof EntityReferenceSchema>

export const TaxonSchema = Type.Object({
  id: Type.Optional(Type.String({ description: 'CURIE ID, e.g. NCBITaxon:9606' })),
  label: Type.Optional(Type.String({ description: 'RDFS Label' })),
})

export type Taxon = Static<typeof TaxonSchema>

export const BioObjectCoreSchema = Type.Intersect([
  NamedObjectCoreSchema,
  Type.Object({ taxon: Type.Optional(TaxonSchema) }),
])

export type BioObjectCore = Static<typeof BioObjectCoreSchema>

export const RelationRefSchema = Type.Intersect([
  NamedObjectCoreSchema,
  Type.Object({
    inverse: Type.Optional(Type.Boolean({ description: 'is relation inverted', default: false })),
  }),
])

export type RelationRef = Static<typeof RelationRefSchema>

export const AssociationSchema = Type.Object({
  evidence_graph: Type.Optional(GraphSchema),
  evidence_types: Type.Optional(
    Type.Array(EntityReferenceSchema, { description: 'Evidence types (ECO classes)' }),
  ),
  id: Type.String({ description: 'Association/annotation unique ID' }),
  negated: Type.Optional(Type.Boolean({ description: 'True if association is negated' })),
  object: BioObjectCoreSchema,
  object_eq: Type.Optional(
    Type.Array(Type.String(), { description: 'Equivalent identifiers to object node' }),
  ),
  object_extensions: Type.Optional(Type.Array(AnnotationExtensionSchema)),
  provided_by: Type.Optional(
    Type.Array(Type.String(), { description: 'Provider of association, e.g. Orphanet, ClinVar' }),
  ),
  publications: Type.Optional(
    Type.Array(EntityReferenceSchema, {
      description: 'Publications supporting association, extracted from evidence graph',
    }),
  ),
  qualifiers: Type.Optional(
    Type.Array(Type.String(), { description: 'Qualifier on the association' }),
  ),
  relation: RelationRefSchema,
  slim: Type.Optional(Type.Array(Type.String(), { description: 'Objects mapped to a slim' })),
  subject: BioObjectCoreSchema,
  subject_eq: Type.Optional(
    Type.Array(Type.String(), { description: 'Equivalent identifiers to subject node' }),
  ),
  subject_extensions: Type.Optional(Type.Array(AnnotationExtensionSchema)),
  type: Type.Optional(Type.String({ description: 'Type of association, e.g. gene-phenotype' })),
})

export type Association = Static<typeof AssociationSchema>

export const SearchResultSchema = Type.Object({
  docs: Type.Optional(Type.Array(Type.Object({}), { description: 'solr docs' })),
  facet_counts: Type.Optional(
    Type.Object({}, { description: 'Mapping between field names and association counts' }),
  ),
  highlighting: Type.Optional(
    Type.Object({}, { description: 'Mapping between id and solr highlight' }),
  ),
  numFound: Type.Optional(
    Type.Integer({ description: 'total number of associations matching query' }),
  ),
})

export type SearchResult = Static<typeof SearchResultSchema>

export const CompactAssociationSetSchema = Type.Object({
  objects: Type.Array(Type.String(), {
    description:
      'List of O, for a given (S,R) pair, yielding (S,R,O) triples. E.g. list of MPs for (MGI:nnn, has_phenotype)',
  }),
  relation: Type.String({ description: 'Relationship type connecting subject and object list' }),
  subject: Type.String({
    description: 'Subject of association (what it is about), e.g. MGI:1201606',
  }),
})

export type CompactAssociationSet = Static<typeof CompactAssociationSetSchema>

export const AssociationResultsSchema = Type.Intersect([
  SearchResultSchema,
  Type.Object({
    associations: Type.Optional(
      Type.Array(AssociationSchema, {
        description: 'Complete representation of full association object, plus evidence',
      }),
    ),
    compact_associations: Type.Optional(
      Type.Array(CompactAssociationSetSchema, {
        description:
          'Compact representation in which objects (e.g. phenotypes) are collected for subject-predicate pairs',
      }),
    ),
    objects: Type.Optional(
      Type.Array(Type.String(), { description: 'List of distinct objects used' }),
    ),
  }),
])

export type AssociationResults = Static<typeof AssociationResultsSchema>

export const AutocompleteResultSchema = Type.Object({
  category: Type.Optional(Type.Array(Type.String(), { description: 'node categories' })),
  equivalent_ids: Type.Optional(Type.Array(Type.String(), { description: 'Equivalent IDs' })),
  has_highlight: Type.Optional(
    Type.Boolean({ description: 'True if highlight can be interpreted as html, else False' }),
  ),
  highlight: Type.Optional(Type.String({ description: 'solr highlight' })),
  id: Type.Optional(Type.String({ description: 'curie formatted id' })),
  label: Type.Optional(Type.Array(Type.String(), { description: 'primary label (rdfs:label)' })),
  match: Type.Optional(
    Type.String({
      description: 'matched part of document (may be primary label, synonym, id, etc)',
    }),
  ),
  taxon: Type.Optional(Type.String({ description: 'taxon as NCBITaxon curie' })),
  taxon_label: Type.Optional(Type.String({ description: 'taxon label' })),
})

export type AutocompleteResult = Static<typeof AutocompleteResultSchema>

export const AutocompleteResultsSchema = Type.Object({
  docs: Type.Optional(
    Type.Array(AutocompleteResultSchema, { description: 'list of AutocompleteResult docs' }),
  ),
})

export type AutocompleteResults = Static<typeof AutocompleteResultsSchema>

export const BioObjectSchema = Type.Intersect([
  NamedObjectSchema,
  Type.Object({
    association_counts: Type.Optional(Type.Object({}, { description: 'association counts' })),
    taxon: Type.Optional(TaxonSchema),
    xrefs: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Database cross-references. These are usually CURIEs, but may also be URLs. E.g. ENSEMBL:ENSG00000099940 ',
      }),
    ),
  }),
])

export type BioObject = Static<typeof BioObjectSchema>

export const CompareInputSchema = Type.Object({
  query_ids: Type.Optional(
    Type.Array(
      Type.Array(Type.String({ description: 'curie formatted id' }), {
        description: 'list of ids',
      }),
      { description: 'list of query profiles' },
    ),
  ),
  reference_ids: Type.Optional(
    Type.Array(Type.String({ description: 'curie formatted id' }), { description: 'list of ids' }),
  ),
})

export type CompareInput = Static<typeof CompareInputSchema>

export const D2PAssociationSchema = Type.Intersect([
  AssociationSchema,
  Type.Object({
    frequency: Type.Optional(EntityReferenceSchema),
    onset: Type.Optional(EntityReferenceSchema),
  }),
])

export type D2PAssociation = Static<typeof D2PAssociationSchema>

export const D2PAssociationResultsSchema = Type.Intersect([
  SearchResultSchema,
  Type.Object({
    associations: Type.Optional(
      Type.Array(D2PAssociationSchema, {
        description:
          'Complete representation of full disease to phenotype association, plus evidence',
      }),
    ),
    compact_associations: Type.Optional(
      Type.Array(CompactAssociationSetSchema, {
        description:
          'Compact representation in which objects (e.g. phenotypes) are collected for subject-predicate pairs',
      }),
    ),
    objects: Type.Optional(
      Type.Array(Type.String(), { description: 'List of distinct objects used' }),
    ),
  }),
])

export type D2PAssociationResults = Static<typeof D2PAssociationResultsSchema>

export const TokenSchema = Type.Object({
  categories: Type.Optional(Type.Array(Type.String(), { description: 'entity categories' })),
  id: Type.Optional(Type.String({ description: 'The CURIE for the entity or token' })),
  terms: Type.Optional(Type.Array(Type.String(), { description: 'terms' })),
})

export type Token = Static<typeof TokenSchema>

export const SpanSchema = Type.Object({
  end: Type.Optional(Type.Integer({ description: 'end of span text relative to content' })),
  start: Type.Optional(Type.Integer({ description: 'start of span text relative to content' })),
  text: Type.Optional(Type.String({ description: 'span text' })),
  token: Type.Optional(
    Type.Array(TokenSchema, { description: 'A token or entity extracted from the span text' }),
  ),
})

export type Span = Static<typeof SpanSchema>

export const EntityAnnotationResultSchema = Type.Object({
  content: Type.Optional(
    Type.String({ default: 'The content from which the entities are extracted from' }),
  ),
  spans: Type.Optional(Type.Array(SpanSchema, { description: 'A marked-up span of text' })),
})

export type EntityAnnotationResult = Static<typeof EntityAnnotationResultSchema>

export const FeatureSchema = Type.Object({
  id: Type.Optional(Type.String({ description: 'curie formatted id' })),
  isPresent: Type.Optional(Type.Boolean({ description: 'is the feature present' })),
  label: Type.Optional(Type.String({ description: 'curie formatted id' })),
  type: Type.Optional(Type.String({ description: 'feature type (only phenotype supported)' })),
})

export type Feature = Static<typeof FeatureSchema>

export const IcNodeSchema = Type.Intersect([
  NodeSchema,
  Type.Object({ IC: Type.Optional(Type.Number({ description: 'Information content' })) }),
])

export type IcNode = Static<typeof IcNodeSchema>

export const LayAutocompleteSchema = Type.Object({
  highlight: Type.Optional(Type.String({ description: 'solr highlight' })),
  id: Type.Optional(Type.String({ description: 'curie formatted id' })),
  label: Type.Optional(Type.String({ description: 'primary label (rdfs:label)' })),
  matched_synonym: Type.Optional(Type.String({ description: 'matched synonym' })),
})

export type LayAutocomplete = Static<typeof LayAutocompleteSchema>

export const LayResultsSchema = Type.Object({
  results: Type.Optional(
    Type.Array(LayAutocompleteSchema, { description: 'list of AutocompleteResult docs' }),
  ),
})

export type LayResults = Static<typeof LayResultsSchema>

export const VariantSetSchema = Type.Object({
  body: Type.String({ description: 'Article content' }),
  category: Type.Optional(Type.String()),
  category_id: Type.Optional(Type.Integer()),
  id: Type.Optional(Type.Integer({ description: 'The unique identifier of a variant set' })),
  pub_date: Type.Optional(Type.String({ format: 'date-time' })),
  title: Type.String({ description: 'Article title' }),
})

export type VariantSet = Static<typeof VariantSetSchema>

export const PageOfVariantSetsSchema = Type.Intersect([
  APageOfResultsSchema,
  Type.Object({ items: Type.Optional(Type.Array(VariantSetSchema)) }),
])

export type PageOfVariantSets = Static<typeof PageOfVariantSetsSchema>

export const PairwiseMatchSchema = Type.Object({
  lcs: Type.Optional(IcNodeSchema),
  match: Type.Optional(IcNodeSchema),
  reference: Type.Optional(IcNodeSchema),
})

export type PairwiseMatch = Static<typeof PairwiseMatchSchema>

export const SeqSchema = Type.Intersect([
  BioObjectSchema,
  Type.Object({
    alphabet: Type.Optional(Type.String({ description: 'one of: DNA, RNA or AA' })),
    md5checksum: Type.Optional(Type.String({ description: 'checksum' })),
    residues: Type.Optional(
      Type.String({ description: 'string representing sequence of residues' }),
    ),
    seqlen: Type.Optional(Type.String({ description: 'length of sequence' })),
  }),
])

export type Seq = Static<typeof SeqSchema>

export const SequencePositionSchema = Type.Object({
  position: Type.Optional(Type.Integer()),
  reference: Type.Optional(Type.String()),
})

export type SequencePosition = Static<typeof SequencePositionSchema>

export const SequenceLocationSchema = Type.Intersect([
  BioObjectSchema,
  Type.Object({
    end: Type.Optional(SequencePositionSchema),
    phase: Type.Optional(Type.Integer()),
    score: Type.Optional(Type.Integer()),
    start: Type.Optional(SequencePositionSchema),
    strand: Type.Optional(
      Type.Integer({ description: "Strand direction: 1=='+', -1=='-', 0 or null infers unknown." }),
    ),
  }),
])

export type SequenceLocation = Static<typeof SequenceLocationSchema>

export const SequenceFeatureSchema = Type.Intersect([
  BioObjectSchema,
  Type.Object({
    homology_associations: Type.Optional(Type.Array(AssociationSchema)),
    locations: Type.Optional(Type.Array(SequenceLocationSchema)),
    seq: Type.Optional(SeqSchema),
  }),
])

export type SequenceFeature = Static<typeof SequenceFeatureSchema>

export const TypedNodeSchema = Type.Intersect([
  NodeSchema,
  Type.Object({
    taxon: Type.Optional(NodeSchema),
    type: Type.Optional(Type.String({ description: 'node type (eg phenotype, disease)' })),
  }),
])

export type TypedNode = Static<typeof TypedNodeSchema>

export const SimMatchSchema = Type.Intersect([
  TypedNodeSchema,
  Type.Object({
    pairwise_match: Type.Optional(Type.Array(PairwiseMatchSchema)),
    rank: Type.Optional(Type.String({ description: 'rank' })),
    score: Type.Optional(Type.Number({ description: 'sim score' })),
    significance: Type.Optional(Type.String({ description: 'p-value' })),
  }),
])

export type SimMatch = Static<typeof SimMatchSchema>

export const SimMetadataSchema = Type.Object({
  max_max_ic: Type.Optional(Type.Number({ description: 'max IC' })),
})

export type SimMetadata = Static<typeof SimMetadataSchema>

export const SimQuerySchema = Type.Object({
  ids: Type.Optional(Type.Array(NodeSchema)),
  negated_ids: Type.Optional(Type.Array(NodeSchema)),
  reference: Type.Optional(TypedNodeSchema),
  target_ids: Type.Optional(Type.Array(Type.Array(NodeSchema))),
  unresolved_ids: Type.Optional(
    Type.Array(Type.String({ description: 'curie formatted id' }), {
      description: 'list of unresolved ids',
    }),
  ),
})

export type SimQuery = Static<typeof SimQuerySchema>

export const SimResultSchema = Type.Object({
  matches: Type.Optional(Type.Array(SimMatchSchema)),
  metadata: Type.Optional(SimMetadataSchema),
  query: Type.Optional(SimQuerySchema),
})

export type SimResult = Static<typeof SimResultSchema>

export const SufficiencyOutputSchema = Type.Object({
  categorical_score: Type.Optional(Type.Number({ description: 'categorical score' })),
  scaled_score: Type.Optional(Type.Number({ description: 'scaled score' })),
  simple_score: Type.Optional(Type.Number({ description: 'simple score' })),
})

export type SufficiencyOutput = Static<typeof SufficiencyOutputSchema>

export const SufficiencyPostInputSchema = Type.Object({
  features: Type.Optional(Type.Array(FeatureSchema, { description: 'list of features' })),
  id: Type.Optional(Type.String({ description: 'curie formatted id' })),
})

export type SufficiencyPostInput = Static<typeof SufficiencyPostInputSchema>

export const MmeSchema = Type.Object({})

export type Mme = Static<typeof MmeSchema>

export const MmeRequestBody = {
  content: { 'application/json': { schema: MmeSchema } },
  required: true,
}
export const VariantSetRequestBody = {
  content: { 'application/json': { schema: VariantSetSchema } },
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
