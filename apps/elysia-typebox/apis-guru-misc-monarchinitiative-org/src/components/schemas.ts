import { t } from 'elysia'

export const APageOfResultsSchema = t.Object({
  page: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Number of this page of results' }),
  ),
  pages: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Total number of pages of results' }),
  ),
  per_page: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Number of items per page of results' }),
  ),
  total: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Total number of results' }),
  ),
})

export const AbstractPropertyValueSchema = t.Object({
  pred: t.Optional(t.String({ description: 'predicate (attribute) part' })),
  val: t.Optional(t.String({ description: 'value part' })),
  xrefs: t.Optional(t.Array(t.String(), { description: 'Xrefs provenance for property-value' })),
})

export const NamedObjectCoreSchema = t.Object({
  category: t.Optional(t.Array(t.String({ description: 'Type of object' }))),
  id: t.String({ description: 'ID or CURIE e.g. MGI:1201606' }),
  iri: t.Optional(t.String({ description: 'IRI' })),
  label: t.Optional(t.String({ description: 'RDFS Label' })),
})

export const SynonymPropertyValueSchema = t.Intersect([AbstractPropertyValueSchema, t.Object({})])

export const NamedObjectSchema = t.Intersect([
  NamedObjectCoreSchema,
  t.Object({
    consider: t.Optional(
      t.Array(
        t.String({ description: 'Potential replacement object (if named object is obsoleted)' }),
      ),
    ),
    deprecated: t.Optional(t.Boolean({ description: 'True if the node is deprecated/obsoleted.' })),
    description: t.Optional(
      t.String({
        description:
          'Descriptive text for the entity. For ontology classes, this will be a definition.',
      }),
    ),
    replaced_by: t.Optional(
      t.Array(t.String({ description: 'Direct 1:1 replacement (if named object is obsoleted)' })),
    ),
    synonyms: t.Optional(
      t.Array(SynonymPropertyValueSchema, { description: 'list of synonyms or alternate labels' }),
    ),
    types: t.Optional(t.Array(t.String({ description: 'Type of object (direct)' }))),
  }),
])

export const RelationSchema = t.Intersect([NamedObjectSchema, t.Object({})])

export const AnnotationExtensionSchema = t.Object({
  filler: t.Optional(NamedObjectSchema),
  relation_chain: t.Optional(
    t.Array(RelationSchema, {
      description: 'Relationship type. If more than one value, interpreted as chain',
    }),
  ),
})

export const EdgeSchema = t.Object({
  meta: t.Optional(t.Object({}, { description: 'metadata about the Edge' })),
  obj: t.Optional(t.String({ description: 'Object (target) Node ID' })),
  pred: t.Optional(t.String({ description: 'Predicate (relation) ID' })),
  sub: t.Optional(t.String({ description: 'Subject (source) Node ID' })),
})

export const NodeSchema = t.Object({
  id: t.String({ description: 'ID or CURIE e.g. MGI:1201606' }),
  label: t.Optional(t.String({ description: 'RDFS Label' })),
})

export const GraphSchema = t.Object({
  edges: t.Optional(t.Array(EdgeSchema, { description: 'All edges in graph' })),
  nodes: t.Optional(t.Array(NodeSchema, { description: 'All nodes in graph' })),
})

export const EntityReferenceSchema = t.Object({
  id: t.Optional(t.String({ description: 'ID or CURIE e.g. MGI:1201606' })),
  label: t.Optional(t.String({ description: 'RDFS Label' })),
})

export const TaxonSchema = t.Object({
  id: t.Optional(t.String({ description: 'CURIE ID, e.g. NCBITaxon:9606' })),
  label: t.Optional(t.String({ description: 'RDFS Label' })),
})

export const BioObjectCoreSchema = t.Intersect([
  NamedObjectCoreSchema,
  t.Object({ taxon: t.Optional(TaxonSchema) }),
])

export const RelationRefSchema = t.Intersect([
  NamedObjectCoreSchema,
  t.Object({
    inverse: t.Optional(t.Boolean({ description: 'is relation inverted', default: false })),
  }),
])

export const AssociationSchema = t.Object({
  evidence_graph: t.Optional(GraphSchema),
  evidence_types: t.Optional(
    t.Array(EntityReferenceSchema, { description: 'Evidence types (ECO classes)' }),
  ),
  id: t.String({ description: 'Association/annotation unique ID' }),
  negated: t.Optional(t.Boolean({ description: 'True if association is negated' })),
  object: BioObjectCoreSchema,
  object_eq: t.Optional(
    t.Array(t.String(), { description: 'Equivalent identifiers to object node' }),
  ),
  object_extensions: t.Optional(t.Array(AnnotationExtensionSchema)),
  provided_by: t.Optional(
    t.Array(t.String(), { description: 'Provider of association, e.g. Orphanet, ClinVar' }),
  ),
  publications: t.Optional(
    t.Array(EntityReferenceSchema, {
      description: 'Publications supporting association, extracted from evidence graph',
    }),
  ),
  qualifiers: t.Optional(t.Array(t.String(), { description: 'Qualifier on the association' })),
  relation: RelationRefSchema,
  slim: t.Optional(t.Array(t.String(), { description: 'Objects mapped to a slim' })),
  subject: BioObjectCoreSchema,
  subject_eq: t.Optional(
    t.Array(t.String(), { description: 'Equivalent identifiers to subject node' }),
  ),
  subject_extensions: t.Optional(t.Array(AnnotationExtensionSchema)),
  type: t.Optional(t.String({ description: 'Type of association, e.g. gene-phenotype' })),
})

export const SearchResultSchema = t.Object({
  docs: t.Optional(t.Array(t.Object({}), { description: 'solr docs' })),
  facet_counts: t.Optional(
    t.Object({}, { description: 'Mapping between field names and association counts' }),
  ),
  highlighting: t.Optional(t.Object({}, { description: 'Mapping between id and solr highlight' })),
  numFound: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'total number of associations matching query',
    }),
  ),
})

export const CompactAssociationSetSchema = t.Object({
  objects: t.Array(t.String(), {
    description:
      'List of O, for a given (S,R) pair, yielding (S,R,O) triples. E.g. list of MPs for (MGI:nnn, has_phenotype)',
  }),
  relation: t.String({ description: 'Relationship type connecting subject and object list' }),
  subject: t.String({ description: 'Subject of association (what it is about), e.g. MGI:1201606' }),
})

export const AssociationResultsSchema = t.Intersect([
  SearchResultSchema,
  t.Object({
    associations: t.Optional(
      t.Array(AssociationSchema, {
        description: 'Complete representation of full association object, plus evidence',
      }),
    ),
    compact_associations: t.Optional(
      t.Array(CompactAssociationSetSchema, {
        description:
          'Compact representation in which objects (e.g. phenotypes) are collected for subject-predicate pairs',
      }),
    ),
    objects: t.Optional(t.Array(t.String(), { description: 'List of distinct objects used' })),
  }),
])

export const AutocompleteResultSchema = t.Object({
  category: t.Optional(t.Array(t.String(), { description: 'node categories' })),
  equivalent_ids: t.Optional(t.Array(t.String(), { description: 'Equivalent IDs' })),
  has_highlight: t.Optional(
    t.Boolean({ description: 'True if highlight can be interpreted as html, else False' }),
  ),
  highlight: t.Optional(t.String({ description: 'solr highlight' })),
  id: t.Optional(t.String({ description: 'curie formatted id' })),
  label: t.Optional(t.Array(t.String(), { description: 'primary label (rdfs:label)' })),
  match: t.Optional(
    t.String({ description: 'matched part of document (may be primary label, synonym, id, etc)' }),
  ),
  taxon: t.Optional(t.String({ description: 'taxon as NCBITaxon curie' })),
  taxon_label: t.Optional(t.String({ description: 'taxon label' })),
})

export const AutocompleteResultsSchema = t.Object({
  docs: t.Optional(
    t.Array(AutocompleteResultSchema, { description: 'list of AutocompleteResult docs' }),
  ),
})

export const BioObjectSchema = t.Intersect([
  NamedObjectSchema,
  t.Object({
    association_counts: t.Optional(t.Object({}, { description: 'association counts' })),
    taxon: t.Optional(TaxonSchema),
    xrefs: t.Optional(
      t.Array(t.String(), {
        description:
          'Database cross-references. These are usually CURIEs, but may also be URLs. E.g. ENSEMBL:ENSG00000099940 ',
      }),
    ),
  }),
])

export const CompareInputSchema = t.Object({
  query_ids: t.Optional(
    t.Array(
      t.Array(t.String({ description: 'curie formatted id' }), { description: 'list of ids' }),
      { description: 'list of query profiles' },
    ),
  ),
  reference_ids: t.Optional(
    t.Array(t.String({ description: 'curie formatted id' }), { description: 'list of ids' }),
  ),
})

export const D2PAssociationSchema = t.Intersect([
  AssociationSchema,
  t.Object({
    frequency: t.Optional(EntityReferenceSchema),
    onset: t.Optional(EntityReferenceSchema),
  }),
])

export const D2PAssociationResultsSchema = t.Intersect([
  SearchResultSchema,
  t.Object({
    associations: t.Optional(
      t.Array(D2PAssociationSchema, {
        description:
          'Complete representation of full disease to phenotype association, plus evidence',
      }),
    ),
    compact_associations: t.Optional(
      t.Array(CompactAssociationSetSchema, {
        description:
          'Compact representation in which objects (e.g. phenotypes) are collected for subject-predicate pairs',
      }),
    ),
    objects: t.Optional(t.Array(t.String(), { description: 'List of distinct objects used' })),
  }),
])

export const TokenSchema = t.Object({
  categories: t.Optional(t.Array(t.String(), { description: 'entity categories' })),
  id: t.Optional(t.String({ description: 'The CURIE for the entity or token' })),
  terms: t.Optional(t.Array(t.String(), { description: 'terms' })),
})

export const SpanSchema = t.Object({
  end: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'end of span text relative to content' }),
  ),
  start: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'start of span text relative to content' }),
  ),
  text: t.Optional(t.String({ description: 'span text' })),
  token: t.Optional(
    t.Array(TokenSchema, { description: 'A token or entity extracted from the span text' }),
  ),
})

export const EntityAnnotationResultSchema = t.Object({
  content: t.Optional(
    t.String({ default: 'The content from which the entities are extracted from' }),
  ),
  spans: t.Optional(t.Array(SpanSchema, { description: 'A marked-up span of text' })),
})

export const FeatureSchema = t.Object({
  id: t.Optional(t.String({ description: 'curie formatted id' })),
  isPresent: t.Optional(t.Boolean({ description: 'is the feature present' })),
  label: t.Optional(t.String({ description: 'curie formatted id' })),
  type: t.Optional(t.String({ description: 'feature type (only phenotype supported)' })),
})

export const IcNodeSchema = t.Intersect([
  NodeSchema,
  t.Object({ IC: t.Optional(t.Number({ description: 'Information content' })) }),
])

export const LayAutocompleteSchema = t.Object({
  highlight: t.Optional(t.String({ description: 'solr highlight' })),
  id: t.Optional(t.String({ description: 'curie formatted id' })),
  label: t.Optional(t.String({ description: 'primary label (rdfs:label)' })),
  matched_synonym: t.Optional(t.String({ description: 'matched synonym' })),
})

export const LayResultsSchema = t.Object({
  results: t.Optional(
    t.Array(LayAutocompleteSchema, { description: 'list of AutocompleteResult docs' }),
  ),
})

export const VariantSetSchema = t.Object({
  body: t.String({ description: 'Article content' }),
  category: t.Optional(t.String()),
  category_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  id: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The unique identifier of a variant set' }),
  ),
  pub_date: t.Optional(t.Date()),
  title: t.String({ description: 'Article title' }),
})

export const PageOfVariantSetsSchema = t.Intersect([
  APageOfResultsSchema,
  t.Object({ items: t.Optional(t.Array(VariantSetSchema)) }),
])

export const PairwiseMatchSchema = t.Object({
  lcs: t.Optional(IcNodeSchema),
  match: t.Optional(IcNodeSchema),
  reference: t.Optional(IcNodeSchema),
})

export const SeqSchema = t.Intersect([
  BioObjectSchema,
  t.Object({
    alphabet: t.Optional(t.String({ description: 'one of: DNA, RNA or AA' })),
    md5checksum: t.Optional(t.String({ description: 'checksum' })),
    residues: t.Optional(t.String({ description: 'string representing sequence of residues' })),
    seqlen: t.Optional(t.String({ description: 'length of sequence' })),
  }),
])

export const SequencePositionSchema = t.Object({
  position: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  reference: t.Optional(t.String()),
})

export const SequenceLocationSchema = t.Intersect([
  BioObjectSchema,
  t.Object({
    end: t.Optional(SequencePositionSchema),
    phase: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    score: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    start: t.Optional(SequencePositionSchema),
    strand: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: "Strand direction: 1=='+', -1=='-', 0 or null infers unknown.",
      }),
    ),
  }),
])

export const SequenceFeatureSchema = t.Intersect([
  BioObjectSchema,
  t.Object({
    homology_associations: t.Optional(t.Array(AssociationSchema)),
    locations: t.Optional(t.Array(SequenceLocationSchema)),
    seq: t.Optional(SeqSchema),
  }),
])

export const TypedNodeSchema = t.Intersect([
  NodeSchema,
  t.Object({
    taxon: t.Optional(NodeSchema),
    type: t.Optional(t.String({ description: 'node type (eg phenotype, disease)' })),
  }),
])

export const SimMatchSchema = t.Intersect([
  TypedNodeSchema,
  t.Object({
    pairwise_match: t.Optional(t.Array(PairwiseMatchSchema)),
    rank: t.Optional(t.String({ description: 'rank' })),
    score: t.Optional(t.Number({ description: 'sim score' })),
    significance: t.Optional(t.String({ description: 'p-value' })),
  }),
])

export const SimMetadataSchema = t.Object({
  max_max_ic: t.Optional(t.Number({ description: 'max IC' })),
})

export const SimQuerySchema = t.Object({
  ids: t.Optional(t.Array(NodeSchema)),
  negated_ids: t.Optional(t.Array(NodeSchema)),
  reference: t.Optional(TypedNodeSchema),
  target_ids: t.Optional(t.Array(t.Array(NodeSchema))),
  unresolved_ids: t.Optional(
    t.Array(t.String({ description: 'curie formatted id' }), {
      description: 'list of unresolved ids',
    }),
  ),
})

export const SimResultSchema = t.Object({
  matches: t.Optional(t.Array(SimMatchSchema)),
  metadata: t.Optional(SimMetadataSchema),
  query: t.Optional(SimQuerySchema),
})

export const SufficiencyOutputSchema = t.Object({
  categorical_score: t.Optional(t.Number({ description: 'categorical score' })),
  scaled_score: t.Optional(t.Number({ description: 'scaled score' })),
  simple_score: t.Optional(t.Number({ description: 'simple score' })),
})

export const SufficiencyPostInputSchema = t.Object({
  features: t.Optional(t.Array(FeatureSchema, { description: 'list of features' })),
  id: t.Optional(t.String({ description: 'curie formatted id' })),
})

export const MmeSchema = t.Object({})
