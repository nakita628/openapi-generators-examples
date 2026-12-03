import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const APageOfResultsSchema = z
  .object({
    page: z.int().meta({ description: 'Number of this page of results' }).exactOptional(),
    pages: z.int().meta({ description: 'Total number of pages of results' }).exactOptional(),
    per_page: z.int().meta({ description: 'Number of items per page of results' }).exactOptional(),
    total: z.int().meta({ description: 'Total number of results' }).exactOptional(),
  })
  .meta({ ref: 'A_page_of_results' })

export type APageOfResults = z.infer<typeof APageOfResultsSchema>

export const AbstractPropertyValueSchema = z
  .object({
    pred: z.string().meta({ description: 'predicate (attribute) part' }).exactOptional(),
    val: z.string().meta({ description: 'value part' }).exactOptional(),
    xrefs: z
      .array(z.string())
      .meta({ description: 'Xrefs provenance for property-value' })
      .exactOptional(),
  })
  .meta({ ref: 'AbstractPropertyValue' })

export type AbstractPropertyValue = z.infer<typeof AbstractPropertyValueSchema>

export const NamedObjectCoreSchema = z
  .object({
    category: z.array(z.string().meta({ description: 'Type of object' })).exactOptional(),
    id: z.string().meta({ description: 'ID or CURIE e.g. MGI:1201606' }),
    iri: z.string().meta({ description: 'IRI' }).exactOptional(),
    label: z.string().meta({ description: 'RDFS Label' }).exactOptional(),
  })
  .meta({ ref: 'NamedObjectCore' })

export type NamedObjectCore = z.infer<typeof NamedObjectCoreSchema>

export const SynonymPropertyValueSchema = z
  .intersection(AbstractPropertyValueSchema, z.object({}))
  .meta({ ref: 'SynonymPropertyValue' })

export type SynonymPropertyValue = z.infer<typeof SynonymPropertyValueSchema>

export const NamedObjectSchema = z
  .intersection(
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
  .meta({ ref: 'NamedObject' })

export type NamedObject = z.infer<typeof NamedObjectSchema>

export const RelationSchema = z
  .intersection(NamedObjectSchema, z.object({}))
  .meta({ ref: 'Relation' })

export type Relation = z.infer<typeof RelationSchema>

export const AnnotationExtensionSchema = z
  .object({
    filler: NamedObjectSchema.meta({
      description: 'Extension interpreted as OWL expression (r1 some r2 some .. some filler).',
    }).exactOptional(),
    relation_chain: z
      .array(RelationSchema)
      .meta({ description: 'Relationship type. If more than one value, interpreted as chain' })
      .exactOptional(),
  })
  .meta({ ref: 'AnnotationExtension' })

export type AnnotationExtension = z.infer<typeof AnnotationExtensionSchema>

export const EdgeSchema = z
  .object({
    meta: z.object({}).meta({ description: 'metadata about the Edge' }).exactOptional(),
    obj: z.string().meta({ description: 'Object (target) Node ID' }).exactOptional(),
    pred: z.string().meta({ description: 'Predicate (relation) ID' }).exactOptional(),
    sub: z.string().meta({ description: 'Subject (source) Node ID' }).exactOptional(),
  })
  .meta({ ref: 'Edge' })

export type Edge = z.infer<typeof EdgeSchema>

export const NodeSchema = z
  .object({
    id: z.string().meta({ description: 'ID or CURIE e.g. MGI:1201606' }),
    label: z.string().meta({ description: 'RDFS Label' }).exactOptional(),
  })
  .meta({ ref: 'Node' })

export type Node = z.infer<typeof NodeSchema>

export const GraphSchema = z
  .object({
    edges: z.array(EdgeSchema).meta({ description: 'All edges in graph' }).exactOptional(),
    nodes: z.array(NodeSchema).meta({ description: 'All nodes in graph' }).exactOptional(),
  })
  .meta({ ref: 'Graph' })

export type Graph = z.infer<typeof GraphSchema>

export const EntityReferenceSchema = z
  .object({
    id: z.string().meta({ description: 'ID or CURIE e.g. MGI:1201606' }).exactOptional(),
    label: z.string().meta({ description: 'RDFS Label' }).exactOptional(),
  })
  .meta({ ref: 'EntityReference' })

export type EntityReference = z.infer<typeof EntityReferenceSchema>

export const TaxonSchema = z
  .object({
    id: z.string().meta({ description: 'CURIE ID, e.g. NCBITaxon:9606' }).exactOptional(),
    label: z.string().meta({ description: 'RDFS Label' }).exactOptional(),
  })
  .meta({ ref: 'Taxon' })

export type Taxon = z.infer<typeof TaxonSchema>

export const BioObjectCoreSchema = z
  .intersection(
    NamedObjectCoreSchema,
    z.object({
      taxon: TaxonSchema.meta({ description: 'Taxon to which the object belongs' }).exactOptional(),
    }),
  )
  .meta({ ref: 'BioObjectCore' })

export type BioObjectCore = z.infer<typeof BioObjectCoreSchema>

export const RelationRefSchema = z
  .intersection(
    NamedObjectCoreSchema,
    z.object({
      inverse: z
        .boolean()
        .default(false)
        .meta({ description: 'is relation inverted' })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'RelationRef' })

export type RelationRef = z.infer<typeof RelationRefSchema>

export const AssociationSchema = z
  .object({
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
  .meta({ ref: 'Association' })

export type Association = z.infer<typeof AssociationSchema>

export const SearchResultSchema = z
  .object({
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
  .meta({ ref: 'SearchResult' })

export type SearchResult = z.infer<typeof SearchResultSchema>

export const CompactAssociationSetSchema = z
  .object({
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
  .meta({ ref: 'CompactAssociationSet' })

export type CompactAssociationSet = z.infer<typeof CompactAssociationSetSchema>

export const AssociationResultsSchema = z
  .intersection(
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
  .meta({ ref: 'AssociationResults' })

export type AssociationResults = z.infer<typeof AssociationResultsSchema>

export const AutocompleteResultSchema = z
  .object({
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
  .meta({ ref: 'AutocompleteResult' })

export type AutocompleteResult = z.infer<typeof AutocompleteResultSchema>

export const AutocompleteResultsSchema = z
  .object({
    docs: z
      .array(AutocompleteResultSchema)
      .meta({ description: 'list of AutocompleteResult docs' })
      .exactOptional(),
  })
  .meta({ ref: 'AutocompleteResults' })

export type AutocompleteResults = z.infer<typeof AutocompleteResultsSchema>

export const BioObjectSchema = z
  .intersection(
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
  .meta({ ref: 'BioObject' })

export type BioObject = z.infer<typeof BioObjectSchema>

export const CompareInputSchema = z
  .object({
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
  .meta({ ref: 'CompareInput' })

export type CompareInput = z.infer<typeof CompareInputSchema>

export const D2PAssociationSchema = z
  .intersection(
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
  .meta({ ref: 'D2PAssociation' })

export type D2PAssociation = z.infer<typeof D2PAssociationSchema>

export const D2PAssociationResultsSchema = z
  .intersection(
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
  .meta({ ref: 'D2PAssociationResults' })

export type D2PAssociationResults = z.infer<typeof D2PAssociationResultsSchema>

export const TokenSchema = z
  .object({
    categories: z.array(z.string()).meta({ description: 'entity categories' }).exactOptional(),
    id: z.string().meta({ description: 'The CURIE for the entity or token' }).exactOptional(),
    terms: z.array(z.string()).meta({ description: 'terms' }).exactOptional(),
  })
  .meta({ ref: 'Token' })

export type Token = z.infer<typeof TokenSchema>

export const SpanSchema = z
  .object({
    end: z.int().meta({ description: 'end of span text relative to content' }).exactOptional(),
    start: z.int().meta({ description: 'start of span text relative to content' }).exactOptional(),
    text: z.string().meta({ description: 'span text' }).exactOptional(),
    token: z
      .array(TokenSchema)
      .meta({ description: 'A token or entity extracted from the span text' })
      .exactOptional(),
  })
  .meta({ ref: 'Span' })

export type Span = z.infer<typeof SpanSchema>

export const EntityAnnotationResultSchema = z
  .object({
    content: z
      .string()
      .default('The content from which the entities are extracted from')
      .exactOptional(),
    spans: z.array(SpanSchema).meta({ description: 'A marked-up span of text' }).exactOptional(),
  })
  .meta({ ref: 'EntityAnnotationResult' })

export type EntityAnnotationResult = z.infer<typeof EntityAnnotationResultSchema>

export const FeatureSchema = z
  .object({
    id: z.string().meta({ description: 'curie formatted id' }).exactOptional(),
    isPresent: z.boolean().meta({ description: 'is the feature present' }).exactOptional(),
    label: z.string().meta({ description: 'curie formatted id' }).exactOptional(),
    type: z
      .string()
      .meta({ description: 'feature type (only phenotype supported)' })
      .exactOptional(),
  })
  .meta({ ref: 'Feature' })

export type Feature = z.infer<typeof FeatureSchema>

export const IcNodeSchema = z
  .intersection(
    NodeSchema,
    z.object({ IC: z.number().meta({ description: 'Information content' }).exactOptional() }),
  )
  .meta({ ref: 'IcNode' })

export type IcNode = z.infer<typeof IcNodeSchema>

export const LayAutocompleteSchema = z
  .object({
    highlight: z.string().meta({ description: 'solr highlight' }).exactOptional(),
    id: z.string().meta({ description: 'curie formatted id' }).exactOptional(),
    label: z.string().meta({ description: 'primary label (rdfs:label)' }).exactOptional(),
    matched_synonym: z.string().meta({ description: 'matched synonym' }).exactOptional(),
  })
  .meta({ ref: 'LayAutocomplete' })

export type LayAutocomplete = z.infer<typeof LayAutocompleteSchema>

export const LayResultsSchema = z
  .object({
    results: z
      .array(LayAutocompleteSchema)
      .meta({ description: 'list of AutocompleteResult docs' })
      .exactOptional(),
  })
  .meta({ ref: 'LayResults' })

export type LayResults = z.infer<typeof LayResultsSchema>

export const VariantSetSchema = z
  .object({
    body: z.string().meta({ description: 'Article content' }),
    category: z.string().exactOptional(),
    category_id: z.int().exactOptional(),
    id: z.int().meta({ description: 'The unique identifier of a variant set' }).exactOptional(),
    pub_date: z.iso.datetime({ offset: true }).exactOptional(),
    title: z.string().meta({ description: 'Article title' }),
  })
  .meta({ ref: 'variant_set' })

export type VariantSet = z.infer<typeof VariantSetSchema>

export const PageOfVariantSetsSchema = z
  .intersection(
    APageOfResultsSchema,
    z.object({ items: z.array(VariantSetSchema).exactOptional() }),
  )
  .meta({ ref: 'Page_of_variant_sets' })

export type PageOfVariantSets = z.infer<typeof PageOfVariantSetsSchema>

export const PairwiseMatchSchema = z
  .object({
    lcs: IcNodeSchema.meta({ description: 'lowest common subsumer' }).exactOptional(),
    match: IcNodeSchema.meta({ description: 'match id' }).exactOptional(),
    reference: IcNodeSchema.meta({ description: 'reference id' }).exactOptional(),
  })
  .meta({ ref: 'PairwiseMatch' })

export type PairwiseMatch = z.infer<typeof PairwiseMatchSchema>

export const SeqSchema = z
  .intersection(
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
  .meta({ ref: 'Seq' })

export type Seq = z.infer<typeof SeqSchema>

export const SequencePositionSchema = z
  .object({ position: z.int().exactOptional(), reference: z.string().exactOptional() })
  .meta({ ref: 'SequencePosition' })

export type SequencePosition = z.infer<typeof SequencePositionSchema>

export const SequenceLocationSchema = z
  .intersection(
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
  .meta({ ref: 'SequenceLocation' })

export type SequenceLocation = z.infer<typeof SequenceLocationSchema>

export const SequenceFeatureSchema = z
  .intersection(
    BioObjectSchema,
    z.object({
      homology_associations: z.array(AssociationSchema).exactOptional(),
      locations: z.array(SequenceLocationSchema).exactOptional(),
      seq: SeqSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'SequenceFeature' })

export type SequenceFeature = z.infer<typeof SequenceFeatureSchema>

export const TypedNodeSchema = z
  .intersection(
    NodeSchema,
    z.object({
      taxon: NodeSchema.meta({ description: 'taxon' }).exactOptional(),
      type: z.string().meta({ description: 'node type (eg phenotype, disease)' }).exactOptional(),
    }),
  )
  .meta({ ref: 'TypedNode' })

export type TypedNode = z.infer<typeof TypedNodeSchema>

export const SimMatchSchema = z
  .intersection(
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
  .meta({ ref: 'SimMatch' })

export type SimMatch = z.infer<typeof SimMatchSchema>

export const SimMetadataSchema = z
  .object({ max_max_ic: z.number().meta({ description: 'max IC' }).exactOptional() })
  .meta({ ref: 'SimMetadata' })

export type SimMetadata = z.infer<typeof SimMetadataSchema>

export const SimQuerySchema = z
  .object({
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
  .meta({ ref: 'SimQuery' })

export type SimQuery = z.infer<typeof SimQuerySchema>

export const SimResultSchema = z
  .object({
    matches: z.array(SimMatchSchema.meta({ description: 'list of matches' })).exactOptional(),
    metadata: SimMetadataSchema.exactOptional(),
    query: SimQuerySchema.exactOptional(),
  })
  .meta({ ref: 'SimResult' })

export type SimResult = z.infer<typeof SimResultSchema>

export const SufficiencyOutputSchema = z
  .object({
    categorical_score: z.number().meta({ description: 'categorical score' }).exactOptional(),
    scaled_score: z.number().meta({ description: 'scaled score' }).exactOptional(),
    simple_score: z.number().meta({ description: 'simple score' }).exactOptional(),
  })
  .meta({ ref: 'SufficiencyOutput' })

export type SufficiencyOutput = z.infer<typeof SufficiencyOutputSchema>

export const SufficiencyPostInputSchema = z
  .object({
    features: z.array(FeatureSchema).meta({ description: 'list of features' }).exactOptional(),
    id: z.string().meta({ description: 'curie formatted id' }).exactOptional(),
  })
  .meta({ ref: 'SufficiencyPostInput' })

export type SufficiencyPostInput = z.infer<typeof SufficiencyPostInputSchema>

export const MmeSchema = z.object({}).meta({ ref: 'mme' })

export type Mme = z.infer<typeof MmeSchema>

export const MmeRequestBody = {
  content: { 'application/json': { schema: resolver(MmeSchema) } },
  required: true,
}
export const VariantSetRequestBody = {
  content: { 'application/json': { schema: resolver(VariantSetSchema) } },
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
