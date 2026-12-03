import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const APageOfResultsSchema = z.object({
  page: z.int().meta({ description: 'Number of this page of results' }).exactOptional(),
  pages: z.int().meta({ description: 'Total number of pages of results' }).exactOptional(),
  per_page: z.int().meta({ description: 'Number of items per page of results' }).exactOptional(),
  total: z.int().meta({ description: 'Total number of results' }).exactOptional(),
})

export type APageOfResults = z.infer<typeof APageOfResultsSchema>

export const AbstractPropertyValueSchema = z.object({
  pred: z.string().meta({ description: 'predicate (attribute) part' }).exactOptional(),
  val: z.string().meta({ description: 'value part' }).exactOptional(),
  xrefs: z
    .array(z.string())
    .meta({ description: 'Xrefs provenance for property-value' })
    .exactOptional(),
})

export type AbstractPropertyValue = z.infer<typeof AbstractPropertyValueSchema>

export const NamedObjectCoreSchema = z.object({
  category: z.array(z.string().meta({ description: 'Type of object' })).exactOptional(),
  id: z.string().meta({ description: 'ID or CURIE e.g. MGI:1201606' }),
  iri: z.string().meta({ description: 'IRI' }).exactOptional(),
  label: z.string().meta({ description: 'RDFS Label' }).exactOptional(),
})

export type NamedObjectCore = z.infer<typeof NamedObjectCoreSchema>

export const SynonymPropertyValueSchema = z.intersection(AbstractPropertyValueSchema, z.object({}))

export type SynonymPropertyValue = z.infer<typeof SynonymPropertyValueSchema>

export const NamedObjectSchema = z.intersection(
  NamedObjectCoreSchema,
  z.object({
    consider: z
      .array(
        z
          .string()
          .meta({ description: 'Potential replacement object (if named object is obsoleted)' }),
      )
      .exactOptional(),
    deprecated: z
      .boolean()
      .meta({ description: 'True if the node is deprecated/obsoleted.' })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Descriptive text for the entity. For ontology classes, this will be a definition.',
      })
      .exactOptional(),
    replaced_by: z
      .array(
        z.string().meta({ description: 'Direct 1:1 replacement (if named object is obsoleted)' }),
      )
      .exactOptional(),
    synonyms: z
      .array(SynonymPropertyValueSchema)
      .meta({ description: 'list of synonyms or alternate labels' })
      .exactOptional(),
    types: z.array(z.string().meta({ description: 'Type of object (direct)' })).exactOptional(),
  }),
)

export type NamedObject = z.infer<typeof NamedObjectSchema>

export const RelationSchema = z.intersection(NamedObjectSchema, z.object({}))

export type Relation = z.infer<typeof RelationSchema>

export const AnnotationExtensionSchema = z.object({
  filler: NamedObjectSchema.meta({
    description: 'Extension interpreted as OWL expression (r1 some r2 some .. some filler).',
  }).exactOptional(),
  relation_chain: z
    .array(RelationSchema)
    .meta({ description: 'Relationship type. If more than one value, interpreted as chain' })
    .exactOptional(),
})

export type AnnotationExtension = z.infer<typeof AnnotationExtensionSchema>

export const EdgeSchema = z.object({
  meta: z.object({}).meta({ description: 'metadata about the Edge' }).exactOptional(),
  obj: z.string().meta({ description: 'Object (target) Node ID' }).exactOptional(),
  pred: z.string().meta({ description: 'Predicate (relation) ID' }).exactOptional(),
  sub: z.string().meta({ description: 'Subject (source) Node ID' }).exactOptional(),
})

export type Edge = z.infer<typeof EdgeSchema>

export const NodeSchema = z.object({
  id: z.string().meta({ description: 'ID or CURIE e.g. MGI:1201606' }),
  label: z.string().meta({ description: 'RDFS Label' }).exactOptional(),
})

export type Node = z.infer<typeof NodeSchema>

export const GraphSchema = z.object({
  edges: z.array(EdgeSchema).meta({ description: 'All edges in graph' }).exactOptional(),
  nodes: z.array(NodeSchema).meta({ description: 'All nodes in graph' }).exactOptional(),
})

export type Graph = z.infer<typeof GraphSchema>

export const EntityReferenceSchema = z.object({
  id: z.string().meta({ description: 'ID or CURIE e.g. MGI:1201606' }).exactOptional(),
  label: z.string().meta({ description: 'RDFS Label' }).exactOptional(),
})

export type EntityReference = z.infer<typeof EntityReferenceSchema>

export const TaxonSchema = z.object({
  id: z.string().meta({ description: 'CURIE ID, e.g. NCBITaxon:9606' }).exactOptional(),
  label: z.string().meta({ description: 'RDFS Label' }).exactOptional(),
})

export type Taxon = z.infer<typeof TaxonSchema>

export const BioObjectCoreSchema = z.intersection(
  NamedObjectCoreSchema,
  z.object({
    taxon: TaxonSchema.meta({ description: 'Taxon to which the object belongs' }).exactOptional(),
  }),
)

export type BioObjectCore = z.infer<typeof BioObjectCoreSchema>

export const RelationRefSchema = z.intersection(
  NamedObjectCoreSchema,
  z.object({
    inverse: z
      .boolean()
      .default(false)
      .meta({ description: 'is relation inverted' })
      .exactOptional(),
  }),
)

export type RelationRef = z.infer<typeof RelationRefSchema>

export const AssociationSchema = z.object({
  evidence_graph: GraphSchema.meta({
    description:
      'An indirect association is a join between two or more direct assocations, e.g. gene to disease via ortholog. We record the full set of associations as a graph object',
  }).exactOptional(),
  evidence_types: z
    .array(EntityReferenceSchema)
    .meta({ description: 'Evidence types (ECO classes)' })
    .exactOptional(),
  id: z.string().meta({ description: 'Association/annotation unique ID' }),
  negated: z.boolean().meta({ description: 'True if association is negated' }).exactOptional(),
  object: BioObjectCoreSchema.meta({
    description: 'Object (sensu RDF), aka target, e.g. HP:0000448, MP:0002109, DOID:14330',
  }),
  object_eq: z
    .array(z.string())
    .meta({ description: 'Equivalent identifiers to object node' })
    .exactOptional(),
  object_extensions: z
    .array(
      AnnotationExtensionSchema.meta({
        description:
          'Additional properties of the object in the context of this association. See http://www.biomedcentral.com/1471-2105/15/155',
      }),
    )
    .exactOptional(),
  provided_by: z
    .array(z.string())
    .meta({ description: 'Provider of association, e.g. Orphanet, ClinVar' })
    .exactOptional(),
  publications: z
    .array(EntityReferenceSchema)
    .meta({ description: 'Publications supporting association, extracted from evidence graph' })
    .exactOptional(),
  qualifiers: z
    .array(z.string())
    .meta({ description: 'Qualifier on the association' })
    .exactOptional(),
  relation: RelationRefSchema.meta({
    description: 'Relationship type connecting subject and object',
  }),
  slim: z.array(z.string()).meta({ description: 'Objects mapped to a slim' }).exactOptional(),
  subject: BioObjectCoreSchema.meta({
    description: 'Subject of association (what it is about), e.g. ClinVar:nnn, MGI:1201606',
  }),
  subject_eq: z
    .array(z.string())
    .meta({ description: 'Equivalent identifiers to subject node' })
    .exactOptional(),
  subject_extensions: z
    .array(
      AnnotationExtensionSchema.meta({
        description: 'Additional properties of the subject in the context of this association.',
      }),
    )
    .exactOptional(),
  type: z
    .string()
    .meta({ description: 'Type of association, e.g. gene-phenotype' })
    .exactOptional(),
})

export type Association = z.infer<typeof AssociationSchema>

export const SearchResultSchema = z.object({
  docs: z.array(z.object({})).meta({ description: 'solr docs' }).exactOptional(),
  facet_counts: z
    .object({})
    .meta({ description: 'Mapping between field names and association counts' })
    .exactOptional(),
  highlighting: z
    .object({})
    .meta({ description: 'Mapping between id and solr highlight' })
    .exactOptional(),
  numFound: z
    .int()
    .meta({ description: 'total number of associations matching query' })
    .exactOptional(),
})

export type SearchResult = z.infer<typeof SearchResultSchema>

export const CompactAssociationSetSchema = z.object({
  objects: z
    .array(z.string())
    .meta({
      description:
        'List of O, for a given (S,R) pair, yielding (S,R,O) triples. E.g. list of MPs for (MGI:nnn, has_phenotype)',
    }),
  relation: z
    .string()
    .meta({ description: 'Relationship type connecting subject and object list' }),
  subject: z
    .string()
    .meta({ description: 'Subject of association (what it is about), e.g. MGI:1201606' }),
})

export type CompactAssociationSet = z.infer<typeof CompactAssociationSetSchema>

export const AssociationResultsSchema = z.intersection(
  SearchResultSchema,
  z.object({
    associations: z
      .array(AssociationSchema)
      .meta({ description: 'Complete representation of full association object, plus evidence' })
      .exactOptional(),
    compact_associations: z
      .array(CompactAssociationSetSchema)
      .meta({
        description:
          'Compact representation in which objects (e.g. phenotypes) are collected for subject-predicate pairs',
      })
      .exactOptional(),
    objects: z
      .array(z.string())
      .meta({ description: 'List of distinct objects used' })
      .exactOptional(),
  }),
)

export type AssociationResults = z.infer<typeof AssociationResultsSchema>

export const AutocompleteResultSchema = z.object({
  category: z.array(z.string()).meta({ description: 'node categories' }).exactOptional(),
  equivalent_ids: z.array(z.string()).meta({ description: 'Equivalent IDs' }).exactOptional(),
  has_highlight: z
    .boolean()
    .meta({ description: 'True if highlight can be interpreted as html, else False' })
    .exactOptional(),
  highlight: z.string().meta({ description: 'solr highlight' }).exactOptional(),
  id: z.string().meta({ description: 'curie formatted id' }).exactOptional(),
  label: z.array(z.string()).meta({ description: 'primary label (rdfs:label)' }).exactOptional(),
  match: z
    .string()
    .meta({ description: 'matched part of document (may be primary label, synonym, id, etc)' })
    .exactOptional(),
  taxon: z.string().meta({ description: 'taxon as NCBITaxon curie' }).exactOptional(),
  taxon_label: z.string().meta({ description: 'taxon label' }).exactOptional(),
})

export type AutocompleteResult = z.infer<typeof AutocompleteResultSchema>

export const AutocompleteResultsSchema = z.object({
  docs: z
    .array(AutocompleteResultSchema)
    .meta({ description: 'list of AutocompleteResult docs' })
    .exactOptional(),
})

export type AutocompleteResults = z.infer<typeof AutocompleteResultsSchema>

export const BioObjectSchema = z.intersection(
  NamedObjectSchema,
  z.object({
    association_counts: z.object({}).meta({ description: 'association counts' }).exactOptional(),
    taxon: TaxonSchema.meta({ description: 'Taxon to which the object belongs' }).exactOptional(),
    xrefs: z
      .array(z.string())
      .meta({
        description:
          'Database cross-references. These are usually CURIEs, but may also be URLs. E.g. ENSEMBL:ENSG00000099940 ',
      })
      .exactOptional(),
  }),
)

export type BioObject = z.infer<typeof BioObjectSchema>

export const CompareInputSchema = z.object({
  query_ids: z
    .array(
      z
        .array(z.string().meta({ description: 'curie formatted id' }))
        .meta({ description: 'list of ids' }),
    )
    .meta({ description: 'list of query profiles' })
    .exactOptional(),
  reference_ids: z
    .array(z.string().meta({ description: 'curie formatted id' }))
    .meta({ description: 'list of ids' })
    .exactOptional(),
})

export type CompareInput = z.infer<typeof CompareInputSchema>

export const D2PAssociationSchema = z.intersection(
  AssociationSchema,
  z.object({
    frequency: EntityReferenceSchema.meta({
      description: 'Frequency of phenotype in patients with disease',
    }).exactOptional(),
    onset: EntityReferenceSchema.meta({
      description: 'Onset of phenotype in disease process',
    }).exactOptional(),
  }),
)

export type D2PAssociation = z.infer<typeof D2PAssociationSchema>

export const D2PAssociationResultsSchema = z.intersection(
  SearchResultSchema,
  z.object({
    associations: z
      .array(D2PAssociationSchema)
      .meta({
        description:
          'Complete representation of full disease to phenotype association, plus evidence',
      })
      .exactOptional(),
    compact_associations: z
      .array(CompactAssociationSetSchema)
      .meta({
        description:
          'Compact representation in which objects (e.g. phenotypes) are collected for subject-predicate pairs',
      })
      .exactOptional(),
    objects: z
      .array(z.string())
      .meta({ description: 'List of distinct objects used' })
      .exactOptional(),
  }),
)

export type D2PAssociationResults = z.infer<typeof D2PAssociationResultsSchema>

export const TokenSchema = z.object({
  categories: z.array(z.string()).meta({ description: 'entity categories' }).exactOptional(),
  id: z.string().meta({ description: 'The CURIE for the entity or token' }).exactOptional(),
  terms: z.array(z.string()).meta({ description: 'terms' }).exactOptional(),
})

export type Token = z.infer<typeof TokenSchema>

export const SpanSchema = z.object({
  end: z.int().meta({ description: 'end of span text relative to content' }).exactOptional(),
  start: z.int().meta({ description: 'start of span text relative to content' }).exactOptional(),
  text: z.string().meta({ description: 'span text' }).exactOptional(),
  token: z
    .array(TokenSchema)
    .meta({ description: 'A token or entity extracted from the span text' })
    .exactOptional(),
})

export type Span = z.infer<typeof SpanSchema>

export const EntityAnnotationResultSchema = z.object({
  content: z
    .string()
    .default('The content from which the entities are extracted from')
    .exactOptional(),
  spans: z.array(SpanSchema).meta({ description: 'A marked-up span of text' }).exactOptional(),
})

export type EntityAnnotationResult = z.infer<typeof EntityAnnotationResultSchema>

export const FeatureSchema = z.object({
  id: z.string().meta({ description: 'curie formatted id' }).exactOptional(),
  isPresent: z.boolean().meta({ description: 'is the feature present' }).exactOptional(),
  label: z.string().meta({ description: 'curie formatted id' }).exactOptional(),
  type: z.string().meta({ description: 'feature type (only phenotype supported)' }).exactOptional(),
})

export type Feature = z.infer<typeof FeatureSchema>

export const IcNodeSchema = z.intersection(
  NodeSchema,
  z.object({ IC: z.number().meta({ description: 'Information content' }).exactOptional() }),
)

export type IcNode = z.infer<typeof IcNodeSchema>

export const LayAutocompleteSchema = z.object({
  highlight: z.string().meta({ description: 'solr highlight' }).exactOptional(),
  id: z.string().meta({ description: 'curie formatted id' }).exactOptional(),
  label: z.string().meta({ description: 'primary label (rdfs:label)' }).exactOptional(),
  matched_synonym: z.string().meta({ description: 'matched synonym' }).exactOptional(),
})

export type LayAutocomplete = z.infer<typeof LayAutocompleteSchema>

export const LayResultsSchema = z.object({
  results: z
    .array(LayAutocompleteSchema)
    .meta({ description: 'list of AutocompleteResult docs' })
    .exactOptional(),
})

export type LayResults = z.infer<typeof LayResultsSchema>

export const VariantSetSchema = z.object({
  body: z.string().meta({ description: 'Article content' }),
  category: z.string().exactOptional(),
  category_id: z.int().exactOptional(),
  id: z.int().meta({ description: 'The unique identifier of a variant set' }).exactOptional(),
  pub_date: z.iso.datetime({ offset: true }).exactOptional(),
  title: z.string().meta({ description: 'Article title' }),
})

export type VariantSet = z.infer<typeof VariantSetSchema>

export const PageOfVariantSetsSchema = z.intersection(
  APageOfResultsSchema,
  z.object({ items: z.array(VariantSetSchema).exactOptional() }),
)

export type PageOfVariantSets = z.infer<typeof PageOfVariantSetsSchema>

export const PairwiseMatchSchema = z.object({
  lcs: IcNodeSchema.meta({ description: 'lowest common subsumer' }).exactOptional(),
  match: IcNodeSchema.meta({ description: 'match id' }).exactOptional(),
  reference: IcNodeSchema.meta({ description: 'reference id' }).exactOptional(),
})

export type PairwiseMatch = z.infer<typeof PairwiseMatchSchema>

export const SeqSchema = z.intersection(
  BioObjectSchema,
  z.object({
    alphabet: z.string().meta({ description: 'one of: DNA, RNA or AA' }).exactOptional(),
    md5checksum: z.string().meta({ description: 'checksum' }).exactOptional(),
    residues: z
      .string()
      .meta({ description: 'string representing sequence of residues' })
      .exactOptional(),
    seqlen: z.string().meta({ description: 'length of sequence' }).exactOptional(),
  }),
)

export type Seq = z.infer<typeof SeqSchema>

export const SequencePositionSchema = z.object({
  position: z.int().exactOptional(),
  reference: z.string().exactOptional(),
})

export type SequencePosition = z.infer<typeof SequencePositionSchema>

export const SequenceLocationSchema = z.intersection(
  BioObjectSchema,
  z.object({
    end: SequencePositionSchema.exactOptional(),
    phase: z.int().exactOptional(),
    score: z.int().exactOptional(),
    start: SequencePositionSchema.exactOptional(),
    strand: z
      .int()
      .meta({ description: "Strand direction: 1=='+', -1=='-', 0 or null infers unknown." })
      .exactOptional(),
  }),
)

export type SequenceLocation = z.infer<typeof SequenceLocationSchema>

export const SequenceFeatureSchema = z.intersection(
  BioObjectSchema,
  z.object({
    homology_associations: z.array(AssociationSchema).exactOptional(),
    locations: z.array(SequenceLocationSchema).exactOptional(),
    seq: SeqSchema.exactOptional(),
  }),
)

export type SequenceFeature = z.infer<typeof SequenceFeatureSchema>

export const TypedNodeSchema = z.intersection(
  NodeSchema,
  z.object({
    taxon: NodeSchema.meta({ description: 'taxon' }).exactOptional(),
    type: z.string().meta({ description: 'node type (eg phenotype, disease)' }).exactOptional(),
  }),
)

export type TypedNode = z.infer<typeof TypedNodeSchema>

export const SimMatchSchema = z.intersection(
  TypedNodeSchema,
  z.object({
    pairwise_match: z
      .array(PairwiseMatchSchema.meta({ description: 'list of pairwise matches' }))
      .exactOptional(),
    rank: z.string().meta({ description: 'rank' }).exactOptional(),
    score: z.number().meta({ description: 'sim score' }).exactOptional(),
    significance: z.string().meta({ description: 'p-value' }).exactOptional(),
  }),
)

export type SimMatch = z.infer<typeof SimMatchSchema>

export const SimMetadataSchema = z.object({
  max_max_ic: z.number().meta({ description: 'max IC' }).exactOptional(),
})

export type SimMetadata = z.infer<typeof SimMetadataSchema>

export const SimQuerySchema = z.object({
  ids: z.array(NodeSchema.meta({ description: 'list of ids' })).exactOptional(),
  negated_ids: z.array(NodeSchema.meta({ description: 'list of ids' })).exactOptional(),
  reference: TypedNodeSchema.meta({
    description: 'reference individual or class (eg gene, disease)',
  }).exactOptional(),
  target_ids: z.array(z.array(NodeSchema.meta({ description: 'query ids' }))).exactOptional(),
  unresolved_ids: z
    .array(z.string().meta({ description: 'curie formatted id' }))
    .meta({ description: 'list of unresolved ids' })
    .exactOptional(),
})

export type SimQuery = z.infer<typeof SimQuerySchema>

export const SimResultSchema = z.object({
  matches: z.array(SimMatchSchema.meta({ description: 'list of matches' })).exactOptional(),
  metadata: SimMetadataSchema.exactOptional(),
  query: SimQuerySchema.exactOptional(),
})

export type SimResult = z.infer<typeof SimResultSchema>

export const SufficiencyOutputSchema = z.object({
  categorical_score: z.number().meta({ description: 'categorical score' }).exactOptional(),
  scaled_score: z.number().meta({ description: 'scaled score' }).exactOptional(),
  simple_score: z.number().meta({ description: 'simple score' }).exactOptional(),
})

export type SufficiencyOutput = z.infer<typeof SufficiencyOutputSchema>

export const SufficiencyPostInputSchema = z.object({
  features: z.array(FeatureSchema).meta({ description: 'list of features' }).exactOptional(),
  id: z.string().meta({ description: 'curie formatted id' }).exactOptional(),
})

export type SufficiencyPostInput = z.infer<typeof SufficiencyPostInputSchema>

export const MmeSchema = z.object({})

export type Mme = z.infer<typeof MmeSchema>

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

export const getAssociationBetweenSubjectObjectHandler = defineHandler({
  param: z.object({ object: z.string(), subject: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
  }),
  response: z.array(AssociationResultsSchema),
})

export const getAssociationFindSubjectCategoryHandler = defineHandler({
  param: z.object({ subject_category: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    subject_taxon: z.string().exactOptional(),
    object_taxon: z.string().exactOptional(),
    relation: z.string().exactOptional(),
  }),
  response: z.array(AssociationResultsSchema),
})

export const getAssociationFindSubjectCategoryObjectCategoryHandler = defineHandler({
  param: z.object({ object_category: z.string(), subject_category: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    subject: z.string().exactOptional(),
    object: z.string().exactOptional(),
    subject_taxon: z.string().exactOptional(),
    object_taxon: z.string().exactOptional(),
    relation: z.string().exactOptional(),
  }),
  response: z.array(AssociationResultsSchema),
})

export const getAssociationFromSubjectHandler = defineHandler({
  param: z.object({ subject: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    object_taxon: z.string().exactOptional(),
    relation: z.string().exactOptional(),
  }),
  response: z.array(AssociationResultsSchema),
})

export const getAssociationToObjectHandler = defineHandler({
  param: z.object({ object: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
  }),
  response: z.array(AssociationResultsSchema),
})

export const getAssociationTypeAssociationTypeHandler = defineHandler({
  param: z.object({ association_type: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    subject: z.string().exactOptional(),
    object: z.string().exactOptional(),
  }),
  response: z.array(AssociationResultsSchema),
})

export const getAssociationIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.array(AssociationResultsSchema),
})

export const getBioentityAnatomyIdGenesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityAnatomyIdGenesTaxidHandler = defineHandler({
  param: z.object({ taxid: z.string(), id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
})

export const getBioentityCaseIdDiseasesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityCaseIdGenotypesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityCaseIdModelsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityCaseIdPhenotypesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityCaseIdVariantsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityDiseaseIdCasesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityDiseaseIdGenesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
    association_type: z.enum(['causal', 'non_causal', 'both']).default('both').exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityDiseaseIdGenotypesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityDiseaseIdModelsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityDiseaseIdModelsTaxonHandler = defineHandler({
  param: z.object({ taxon: z.string(), id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityDiseaseIdPathwaysHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityDiseaseIdPhenotypesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: D2PAssociationResultsSchema,
})

export const getBioentityDiseaseIdPublicationsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityDiseaseIdTreatmentHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
  }),
})

export const getBioentityDiseaseIdVariantsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityFunctionIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    evidence: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const getBioentityFunctionIdGenesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
    relationship_type: z
      .enum(['involved_in', 'involved_in_regulation_of', 'acts_upstream_of_or_within'])
      .default('involved_in')
      .exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityFunctionIdPublicationsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    evidence: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const getBioentityFunctionIdTaxonsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    evidence: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const getBioentityGeneIdAnatomyHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityGeneIdCasesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityGeneIdDiseasesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
    association_type: z.enum(['causal', 'non_causal', 'both']).default('both').exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityGeneIdExpressionAnatomyHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityGeneIdFunctionHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityGeneIdGenotypesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityGeneIdHomologsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    homology_type: z.enum(['P', 'O', 'LDO']).exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityGeneIdInteractionsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityGeneIdModelsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityGeneIdOrthologDiseasesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityGeneIdOrthologPhenotypesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityGeneIdPathwaysHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityGeneIdPhenotypesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityGeneIdPublicationsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityGeneIdVariantsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityGenotypeIdCasesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityGenotypeIdDiseasesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityGenotypeIdGenesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityGenotypeIdGenotypesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityGenotypeIdModelsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityGenotypeIdPhenotypesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityGenotypeIdPublicationsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityGenotypeIdVariantsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityGotermIdGenesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    relationship_type: z
      .enum(['involved_in', 'involved_in_regulation_of', 'acts_upstream_of_or_within'])
      .default('involved_in')
      .exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityModelIdCasesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityModelIdDiseasesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityModelIdGenesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityModelIdGenotypesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityModelIdPhenotypesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityModelIdPublicationsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityModelIdVariantsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityPathwayIdDiseasesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityPathwayIdGenesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityPathwayIdPhenotypesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityPhenotypeIdAnatomyHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
  }),
  response: z.array(NamedObjectSchema),
})

export const getBioentityPhenotypeIdCasesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityPhenotypeIdDiseasesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: D2PAssociationResultsSchema,
})

export const getBioentityPhenotypeIdGeneTaxidIdsHandler = defineHandler({
  param: z.object({ taxid: z.string(), id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
  }),
})

export const getBioentityPhenotypeIdGenesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityPhenotypeIdGenotypesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityPhenotypeIdPathwaysHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityPhenotypeIdPublicationsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityPhenotypeIdVariantsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityPublicationIdDiseasesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityPublicationIdGenesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityPublicationIdGenotypesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityPublicationIdModelsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityPublicationIdPhenotypesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityPublicationIdVariantsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentitySubstanceIdParticipantInHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
  }),
  response: z.array(AssociationSchema),
})

export const getBioentitySubstanceIdRolesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
  }),
  response: z.array(AssociationSchema),
})

export const getBioentitySubstanceIdTreatsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
  }),
})

export const getBioentityVariantIdCasesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityVariantIdDiseasesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityVariantIdGenesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityVariantIdGenotypesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityVariantIdModelsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityVariantIdPhenotypesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityVariantIdPublicationsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
  }),
  response: BioObjectSchema,
})

export const getBioentityIdAssociationsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    direct_taxon: z.stringbool().default(false).exactOptional(),
    relation: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: AssociationResultsSchema,
})

export const getBioentityTypeIdHandler = defineHandler({
  param: z.object({
    type: z.enum([
      'gene',
      'variant',
      'genotype',
      'phenotype',
      'disease',
      'goterm',
      'pathway',
      'anatomy',
      'substance',
      'individual',
      'publication',
      'model',
      'case',
    ]),
    id: z.string(),
  }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    facet: z.stringbool().default(false).exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    unselect_evidence: z.stringbool().default(false).exactOptional(),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    fetch_objects: z.stringbool().default(false).exactOptional(),
    use_compact_associations: z.stringbool().default(false).exactOptional(),
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    evidence: z.string().exactOptional(),
    direct: z.stringbool().default(false).exactOptional(),
    get_association_counts: z.stringbool().default(false).exactOptional(),
    distinct_counts: z.stringbool().default(false).exactOptional(),
  }),
})

export const getBioentitysetAssociationsHandler = defineHandler({
  query: z.object({
    subject: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    background: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    object_category: z.string().exactOptional(),
    object_slim: z.string().exactOptional(),
  }),
  response: z.array(AssociationResultsSchema),
})

export const getBioentitysetDescriptorCountsHandler = defineHandler({
  query: z.object({
    subject: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    background: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    object_category: z.string().exactOptional(),
    object_slim: z.string().exactOptional(),
  }),
})

export const getBioentitysetGraphHandler = defineHandler({
  query: z.object({
    subject: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    background: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    object_category: z.string().exactOptional(),
    object_slim: z.string().exactOptional(),
  }),
})

export const getBioentitysetHomologsIndexHandler = defineHandler({
  query: z.object({
    subject: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.array(AssociationResultsSchema),
})

export const getBioentitysetOverrepresentationHandler = defineHandler({
  query: z.object({
    object_category: z.string().exactOptional(),
    subject: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    background: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    subject_category: z.string().default('gene').exactOptional(),
    max_p_value: z.string().default('0.05').exactOptional(),
    ontology: z.string().exactOptional(),
    taxon: z.string().exactOptional(),
  }),
})

export const getBioentitysetSlimmerAnatomyHandler = defineHandler({
  query: z.object({
    subject: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    slim: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getBioentitysetSlimmerFunctionHandler = defineHandler({
  query: z.object({
    relationship_type: z
      .enum(['involved_in', 'acts_upstream_of_or_within'])
      .default('acts_upstream_of_or_within')
      .exactOptional(),
    subject: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    slim: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getBioentitysetSlimmerPhenotypeHandler = defineHandler({
  query: z.object({
    subject: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    slim: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getCamActivityHandler = defineHandler({
  query: z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }),
})

export const getCamInstanceIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }),
  response: z.array(AssociationSchema),
})

export const getCamInstancesHandler = defineHandler({})

export const getCamModelHandler = defineHandler({})

export const getCamModelContributorsHandler = defineHandler({})

export const getCamModelPropertiesHandler = defineHandler({
  query: z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }),
})

export const getCamModelPropertyValuesHandler = defineHandler({
  query: z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }),
})

export const getCamModelQueryHandler = defineHandler({
  query: z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }),
})

export const getCamModelIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getCamPhysicalInteractionHandler = defineHandler({
  query: z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }),
})

export const getEvidenceGraphIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.array(GraphSchema),
})

export const getEvidenceGraphIdTableHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ is_publication: z.stringbool().default(false).exactOptional() }),
  response: z.array(AssociationResultsSchema),
})

export const getGenomeFeaturesWithinBuildReferenceBeginEndHandler = defineHandler({
  param: z.object({ build: z.string(), reference: z.string(), begin: z.string(), end: z.string() }),
  response: z.array(SequenceFeatureSchema),
})

export const getGraphEdgesFromIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    depth: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    direction: z.enum(['INCOMING', 'OUTGOING', 'BOTH']).default('BOTH').exactOptional(),
    relationship_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    entail: z.stringbool().default(false).exactOptional(),
    graph: z.enum(['data', 'ontology']).default('data').exactOptional(),
  }),
  response: z.array(GraphSchema),
})

export const getGraphNodeIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.array(BioObjectSchema),
})

export const getIdentifierMapperSourceTargetIndexHandler = defineHandler({
  param: z.object({ source: z.string(), target: z.string() }),
  response: z.array(AssociationSchema),
})

export const getIdentifierPrefixesIndexHandler = defineHandler({})

export const getIdentifierPrefixesContractUriHandler = defineHandler({
  param: z.object({ uri: z.string() }),
})

export const getIdentifierPrefixesExpandIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getIndividualPedigreeIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.array(AssociationSchema),
})

export const getIndividualIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.array(AssociationSchema),
})

export const getMartCaseObjectCategoryTaxonHandler = defineHandler({
  param: z.object({ taxon: z.string(), object_category: z.string() }),
  query: z.object({
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const getMartDiseaseObjectCategoryTaxonHandler = defineHandler({
  param: z.object({ taxon: z.string(), object_category: z.string() }),
  query: z.object({
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const getMartGeneObjectCategoryTaxonHandler = defineHandler({
  param: z.object({ taxon: z.string(), object_category: z.string() }),
  query: z.object({
    slim: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const getMartOrthologTaxon1Taxon2Handler = defineHandler({
  param: z.object({ taxon2: z.string(), taxon1: z.string() }),
})

export const getMartParalogTaxon1Taxon2Handler = defineHandler({
  param: z.object({ taxon2: z.string(), taxon1: z.string() }),
})

export const getMetadataDatasetsHandler = defineHandler({})

export const postMmeDiseaseHandler = defineHandler({ json: MmeSchema })

export const postMmeFlyHandler = defineHandler({ json: MmeSchema })

export const postMmeMouseHandler = defineHandler({ json: MmeSchema })

export const postMmeNematodeHandler = defineHandler({ json: MmeSchema })

export const postMmeZebrafishHandler = defineHandler({ json: MmeSchema })

export const getNlpAnnotateIndexHandler = defineHandler({
  query: z.object({
    content: z.string().exactOptional(),
    include_category: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude_category: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    min_length: z.string().default('4').exactOptional(),
    longest_only: z.stringbool().default(false).exactOptional(),
    include_abbreviation: z.stringbool().default(false).exactOptional(),
    include_acronym: z.stringbool().default(false).exactOptional(),
    include_numbers: z.stringbool().default(false).exactOptional(),
  }),
})

export const postNlpAnnotateIndexHandler = defineHandler({
  query: z.object({
    content: z.string().exactOptional(),
    include_category: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude_category: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    min_length: z.string().default('4').exactOptional(),
    longest_only: z.stringbool().default(false).exactOptional(),
    include_abbreviation: z.stringbool().default(false).exactOptional(),
    include_acronym: z.stringbool().default(false).exactOptional(),
    include_numbers: z.stringbool().default(false).exactOptional(),
  }),
})

export const getNlpAnnotateEntitiesHandler = defineHandler({
  query: z.object({
    content: z.string().exactOptional(),
    include_category: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude_category: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    min_length: z.string().default('4').exactOptional(),
    longest_only: z.stringbool().default(false).exactOptional(),
    include_abbreviation: z.stringbool().default(false).exactOptional(),
    include_acronym: z.stringbool().default(false).exactOptional(),
    include_numbers: z.stringbool().default(false).exactOptional(),
  }),
  response: EntityAnnotationResultSchema,
})

export const postNlpAnnotateEntitiesHandler = defineHandler({
  query: z.object({
    content: z.string().exactOptional(),
    include_category: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude_category: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    min_length: z.string().default('4').exactOptional(),
    longest_only: z.stringbool().default(false).exactOptional(),
    include_abbreviation: z.stringbool().default(false).exactOptional(),
    include_acronym: z.stringbool().default(false).exactOptional(),
    include_numbers: z.stringbool().default(false).exactOptional(),
  }),
  response: EntityAnnotationResultSchema,
})

export const getOntolIdentifierIndexHandler = defineHandler({
  query: z.object({
    label: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
})

export const postOntolIdentifierIndexHandler = defineHandler({
  query: z.object({
    label: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
})

export const getOntolInformationContentSubjectCategoryObjectCategorySubjectTaxonHandler =
  defineHandler({
    param: z.object({
      subject_category: z.string(),
      object_category: z.string(),
      subject_taxon: z.string(),
    }),
    query: z.object({ evidence: z.string().exactOptional() }),
  })

export const getOntolLabelerIndexHandler = defineHandler({
  query: z.object({
    id: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
})

export const getOntolSubgraphOntologyNodeHandler = defineHandler({
  param: z.object({ node: z.string(), ontology: z.string() }),
  query: z.object({
    cnode: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    include_ancestors: z.stringbool().default(true).exactOptional(),
    include_descendants: z.stringbool().exactOptional(),
    relation: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['subClassOf', 'BFO:0000050'])
      .exactOptional(),
    include_meta: z.stringbool().default(false).exactOptional(),
  }),
})

export const postOntolSubgraphOntologyNodeHandler = defineHandler({
  param: z.object({ node: z.string(), ontology: z.string() }),
  query: z.object({
    cnode: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    include_ancestors: z.stringbool().default(true).exactOptional(),
    include_descendants: z.stringbool().exactOptional(),
    relation: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['subClassOf', 'BFO:0000050'])
      .exactOptional(),
    include_meta: z.stringbool().default(false).exactOptional(),
  }),
})

export const getOntologySharedSubjectObjectHandler = defineHandler({
  param: z.object({ subject: z.string(), object: z.string() }),
})

export const getOntologySubsetIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getOntologyTermIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getOntologyTermIdGraphHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    graph_type: z
      .enum([
        'topology_graph',
        'regulates_transitivity_graph',
        'neighborhood_graph',
        'neighborhood_limited_graph',
      ])
      .default('topology_graph')
      .exactOptional(),
  }),
})

export const getOntologyTermIdSubgraphHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    cnode: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    include_ancestors: z.stringbool().default(true).exactOptional(),
    include_descendants: z.stringbool().exactOptional(),
    relation: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['subClassOf', 'BFO:0000050'])
      .exactOptional(),
    include_meta: z.stringbool().default(false).exactOptional(),
  }),
})

export const getOntologyTermIdSubsetsHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getOwlOntologyDlqueryQueryHandler = defineHandler({
  param: z.object({ query: z.string() }),
  response: z.array(AssociationSchema),
})

export const getOwlOntologySparqlQueryHandler = defineHandler({
  param: z.object({ query: z.string() }),
  response: z.array(AssociationSchema),
})

export const getPairSimJaccardId1Id2Handler = defineHandler({
  param: z.object({ id2: z.string(), id1: z.string() }),
  query: z.object({ object_category: z.string().exactOptional() }),
})

export const getRelationUsageIndexHandler = defineHandler({
  query: z.object({
    subject_taxon: z.string().exactOptional(),
    evidence: z.string().exactOptional(),
  }),
  response: z.array(AssociationResultsSchema),
})

export const getRelationUsageBetweenSubjectCategoryObjectCategoryHandler = defineHandler({
  param: z.object({ subject_category: z.string(), object_category: z.string() }),
  query: z.object({
    subject_taxon: z.string().exactOptional(),
    evidence: z.string().exactOptional(),
  }),
  response: z.array(AssociationResultsSchema),
})

export const getRelationUsagePivotHandler = defineHandler({
  query: z.object({
    subject_taxon: z.string().exactOptional(),
    evidence: z.string().exactOptional(),
  }),
  response: z.array(AssociationResultsSchema),
})

export const getRelationUsagePivotLabelHandler = defineHandler({
  query: z.object({
    subject_taxon: z.string().exactOptional(),
    evidence: z.string().exactOptional(),
  }),
  response: z.array(AssociationResultsSchema),
})

export const getSearchEntityAutocompleteTermHandler = defineHandler({
  param: z.object({ term: z.string() }),
  query: z.object({
    fq: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    category: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    prefix: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    include_eqs: z.stringbool().default(false).exactOptional(),
    boost_fx: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    boost_q: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .exactOptional(),
    start: z.string().default('0').exactOptional(),
    highlight_class: z.string().exactOptional(),
    min_match: z.string().exactOptional(),
    exclude_groups: z.stringbool().default(false).exactOptional(),
    minimal_tokenizer: z.stringbool().default(false).exactOptional(),
  }),
  response: AutocompleteResultsSchema,
})

export const getSearchEntityHpoPlTermHandler = defineHandler({
  param: z.object({ term: z.string() }),
  query: z.object({
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    start: z.string().default('0').exactOptional(),
    phenotype_group: z.string().exactOptional(),
    phenotype_group_label: z.string().exactOptional(),
    anatomical_system: z.string().exactOptional(),
    anatomical_system_label: z.string().exactOptional(),
    highlight_class: z.string().exactOptional(),
  }),
  response: LayResultsSchema,
})

export const getSearchEntityTermHandler = defineHandler({
  param: z.object({ term: z.string() }),
  query: z.object({
    fq: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    category: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    prefix: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    include_eqs: z.stringbool().default(false).exactOptional(),
    boost_fx: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    boost_q: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    taxon: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .exactOptional(),
    start: z.string().default('0').exactOptional(),
    highlight_class: z.string().exactOptional(),
    min_match: z.string().exactOptional(),
    exclude_groups: z.stringbool().default(false).exactOptional(),
    minimal_tokenizer: z.stringbool().default(false).exactOptional(),
  }),
  response: SearchResultSchema,
})

export const getSimCompareHandler = defineHandler({
  query: z.object({
    is_feature_set: z.stringbool().default(true).exactOptional(),
    metric: z
      .enum(['phenodigm', 'jaccard', 'simGIC', 'resnik', 'symmetric_resnik'])
      .default('phenodigm')
      .exactOptional(),
    ref_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
    query_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
  }),
  response: SimResultSchema,
})

export const postSimCompareHandler = defineHandler({
  json: CompareInputSchema,
  response: SimResultSchema,
})

export const getSimScoreHandler = defineHandler({
  query: z.object({
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    absent_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
  }),
  response: SufficiencyOutputSchema,
})

export const postSimScoreHandler = defineHandler({
  json: SufficiencyPostInputSchema,
  response: SufficiencyOutputSchema,
})

export const getSimSearchHandler = defineHandler({
  query: z.object({
    is_feature_set: z.stringbool().default(true).exactOptional(),
    metric: z
      .enum(['phenodigm', 'jaccard', 'simGIC', 'resnik', 'symmetric_resnik'])
      .default('phenodigm')
      .exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .exactOptional(),
    taxon: z.string().exactOptional(),
  }),
  response: SimResultSchema,
})

export const getVariationSetIndexHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(2),
          z.literal(10),
          z.literal(20),
          z.literal(30),
          z.literal(40),
          z.literal(50),
        ]),
      )
      .default(10)
      .exactOptional(),
  }),
  response: PageOfVariantSetsSchema,
})

export const postVariationSetIndexHandler = defineHandler({ json: VariantSetSchema })

export const getVariationSetAnalyzeIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.array(AssociationSchema),
})

export const getVariationSetArchiveYearMonthDayHandler = defineHandler({
  param: z.object({
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    month: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    day: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(2),
          z.literal(10),
          z.literal(20),
          z.literal(30),
          z.literal(40),
          z.literal(50),
        ]),
      )
      .default(10)
      .exactOptional(),
  }),
  response: PageOfVariantSetsSchema,
})

export const getVariationSetIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: VariantSetSchema,
})

export const putVariationSetIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: VariantSetSchema,
})

export const deleteVariationSetIdHandler = defineHandler({ param: z.object({ id: z.string() }) })
