import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const APageOfResultsSchema = v.pipe(
  v.partial(
    v.object({
      page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of this page of results'),
      ),
      pages: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of pages of results'),
      ),
      per_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of items per page of results'),
      ),
      total: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total number of results')),
    }),
  ),
  v.metadata({ ref: 'A_page_of_results' }),
)

export type APageOfResults = v.InferOutput<typeof APageOfResultsSchema>

export const AbstractPropertyValueSchema = v.pipe(
  v.partial(
    v.object({
      pred: v.pipe(v.string(), v.description('predicate (attribute) part')),
      val: v.pipe(v.string(), v.description('value part')),
      xrefs: v.pipe(v.array(v.string()), v.description('Xrefs provenance for property-value')),
    }),
  ),
  v.metadata({ ref: 'AbstractPropertyValue' }),
)

export type AbstractPropertyValue = v.InferOutput<typeof AbstractPropertyValueSchema>

export const NamedObjectCoreSchema = v.pipe(
  v.object({
    category: v.optional(v.array(v.pipe(v.string(), v.description('Type of object')))),
    id: v.pipe(v.string(), v.description('ID or CURIE e.g. MGI:1201606')),
    iri: v.optional(v.pipe(v.string(), v.description('IRI'))),
    label: v.optional(v.pipe(v.string(), v.description('RDFS Label'))),
  }),
  v.metadata({ ref: 'NamedObjectCore' }),
)

export type NamedObjectCore = v.InferOutput<typeof NamedObjectCoreSchema>

export const SynonymPropertyValueSchema = v.pipe(
  v.intersect([AbstractPropertyValueSchema, v.partial(v.object({}))]),
  v.metadata({ ref: 'SynonymPropertyValue' }),
)

export type SynonymPropertyValue = v.InferOutput<typeof SynonymPropertyValueSchema>

export const NamedObjectSchema = v.pipe(
  v.intersect([
    NamedObjectCoreSchema,
    v.partial(
      v.object({
        consider: v.array(
          v.pipe(
            v.string(),
            v.description('Potential replacement object (if named object is obsoleted)'),
          ),
        ),
        deprecated: v.pipe(v.boolean(), v.description('True if the node is deprecated/obsoleted.')),
        description: v.pipe(
          v.string(),
          v.description(
            'Descriptive text for the entity. For ontology classes, this will be a definition.',
          ),
        ),
        replaced_by: v.array(
          v.pipe(
            v.string(),
            v.description('Direct 1:1 replacement (if named object is obsoleted)'),
          ),
        ),
        synonyms: v.pipe(
          v.array(SynonymPropertyValueSchema),
          v.description('list of synonyms or alternate labels'),
        ),
        types: v.array(v.pipe(v.string(), v.description('Type of object (direct)'))),
      }),
    ),
  ]),
  v.metadata({ ref: 'NamedObject' }),
)

export type NamedObject = v.InferOutput<typeof NamedObjectSchema>

export const RelationSchema = v.pipe(
  v.intersect([NamedObjectSchema, v.partial(v.object({}))]),
  v.metadata({ ref: 'Relation' }),
)

export type Relation = v.InferOutput<typeof RelationSchema>

export const AnnotationExtensionSchema = v.pipe(
  v.partial(
    v.object({
      filler: v.pipe(
        NamedObjectSchema,
        v.description('Extension interpreted as OWL expression (r1 some r2 some .. some filler).'),
      ),
      relation_chain: v.pipe(
        v.array(RelationSchema),
        v.description('Relationship type. If more than one value, interpreted as chain'),
      ),
    }),
  ),
  v.metadata({ ref: 'AnnotationExtension' }),
)

export type AnnotationExtension = v.InferOutput<typeof AnnotationExtensionSchema>

export const EdgeSchema = v.pipe(
  v.partial(
    v.object({
      meta: v.pipe(v.object({}), v.description('metadata about the Edge')),
      obj: v.pipe(v.string(), v.description('Object (target) Node ID')),
      pred: v.pipe(v.string(), v.description('Predicate (relation) ID')),
      sub: v.pipe(v.string(), v.description('Subject (source) Node ID')),
    }),
  ),
  v.metadata({ ref: 'Edge' }),
)

export type Edge = v.InferOutput<typeof EdgeSchema>

export const NodeSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('ID or CURIE e.g. MGI:1201606')),
    label: v.optional(v.pipe(v.string(), v.description('RDFS Label'))),
  }),
  v.metadata({ ref: 'Node' }),
)

export type Node = v.InferOutput<typeof NodeSchema>

export const GraphSchema = v.pipe(
  v.partial(
    v.object({
      edges: v.pipe(v.array(EdgeSchema), v.description('All edges in graph')),
      nodes: v.pipe(v.array(NodeSchema), v.description('All nodes in graph')),
    }),
  ),
  v.metadata({ ref: 'Graph' }),
)

export type Graph = v.InferOutput<typeof GraphSchema>

export const EntityReferenceSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('ID or CURIE e.g. MGI:1201606')),
      label: v.pipe(v.string(), v.description('RDFS Label')),
    }),
  ),
  v.metadata({ ref: 'EntityReference' }),
)

export type EntityReference = v.InferOutput<typeof EntityReferenceSchema>

export const TaxonSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('CURIE ID, e.g. NCBITaxon:9606')),
      label: v.pipe(v.string(), v.description('RDFS Label')),
    }),
  ),
  v.metadata({ ref: 'Taxon' }),
)

export type Taxon = v.InferOutput<typeof TaxonSchema>

export const BioObjectCoreSchema = v.pipe(
  v.intersect([
    NamedObjectCoreSchema,
    v.partial(
      v.object({ taxon: v.pipe(TaxonSchema, v.description('Taxon to which the object belongs')) }),
    ),
  ]),
  v.metadata({ ref: 'BioObjectCore' }),
)

export type BioObjectCore = v.InferOutput<typeof BioObjectCoreSchema>

export const RelationRefSchema = v.pipe(
  v.intersect([
    NamedObjectCoreSchema,
    v.object({
      inverse: v.pipe(v.optional(v.boolean(), false), v.description('is relation inverted')),
    }),
  ]),
  v.metadata({ ref: 'RelationRef' }),
)

export type RelationRef = v.InferOutput<typeof RelationRefSchema>

export const AssociationSchema = v.pipe(
  v.object({
    evidence_graph: v.optional(
      v.pipe(
        GraphSchema,
        v.description(
          'An indirect association is a join between two or more direct assocations, e.g. gene to disease via ortholog. We record the full set of associations as a graph object',
        ),
      ),
    ),
    evidence_types: v.optional(
      v.pipe(v.array(EntityReferenceSchema), v.description('Evidence types (ECO classes)')),
    ),
    id: v.pipe(v.string(), v.description('Association/annotation unique ID')),
    negated: v.optional(v.pipe(v.boolean(), v.description('True if association is negated'))),
    object: v.pipe(
      BioObjectCoreSchema,
      v.description('Object (sensu RDF), aka target, e.g. HP:0000448, MP:0002109, DOID:14330'),
    ),
    object_eq: v.optional(
      v.pipe(v.array(v.string()), v.description('Equivalent identifiers to object node')),
    ),
    object_extensions: v.optional(
      v.array(
        v.pipe(
          AnnotationExtensionSchema,
          v.description(
            'Additional properties of the object in the context of this association. See http://www.biomedcentral.com/1471-2105/15/155',
          ),
        ),
      ),
    ),
    provided_by: v.optional(
      v.pipe(v.array(v.string()), v.description('Provider of association, e.g. Orphanet, ClinVar')),
    ),
    publications: v.optional(
      v.pipe(
        v.array(EntityReferenceSchema),
        v.description('Publications supporting association, extracted from evidence graph'),
      ),
    ),
    qualifiers: v.optional(
      v.pipe(v.array(v.string()), v.description('Qualifier on the association')),
    ),
    relation: v.pipe(
      RelationRefSchema,
      v.description('Relationship type connecting subject and object'),
    ),
    slim: v.optional(v.pipe(v.array(v.string()), v.description('Objects mapped to a slim'))),
    subject: v.pipe(
      BioObjectCoreSchema,
      v.description('Subject of association (what it is about), e.g. ClinVar:nnn, MGI:1201606'),
    ),
    subject_eq: v.optional(
      v.pipe(v.array(v.string()), v.description('Equivalent identifiers to subject node')),
    ),
    subject_extensions: v.optional(
      v.array(
        v.pipe(
          AnnotationExtensionSchema,
          v.description('Additional properties of the subject in the context of this association.'),
        ),
      ),
    ),
    type: v.optional(v.pipe(v.string(), v.description('Type of association, e.g. gene-phenotype'))),
  }),
  v.metadata({ ref: 'Association' }),
)

export type Association = v.InferOutput<typeof AssociationSchema>

export const SearchResultSchema = v.pipe(
  v.partial(
    v.object({
      docs: v.pipe(v.array(v.object({})), v.description('solr docs')),
      facet_counts: v.pipe(
        v.object({}),
        v.description('Mapping between field names and association counts'),
      ),
      highlighting: v.pipe(v.object({}), v.description('Mapping between id and solr highlight')),
      numFound: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('total number of associations matching query'),
      ),
    }),
  ),
  v.metadata({ ref: 'SearchResult' }),
)

export type SearchResult = v.InferOutput<typeof SearchResultSchema>

export const CompactAssociationSetSchema = v.pipe(
  v.object({
    objects: v.pipe(
      v.array(v.string()),
      v.description(
        'List of O, for a given (S,R) pair, yielding (S,R,O) triples. E.g. list of MPs for (MGI:nnn, has_phenotype)',
      ),
    ),
    relation: v.pipe(
      v.string(),
      v.description('Relationship type connecting subject and object list'),
    ),
    subject: v.pipe(
      v.string(),
      v.description('Subject of association (what it is about), e.g. MGI:1201606'),
    ),
  }),
  v.metadata({ ref: 'CompactAssociationSet' }),
)

export type CompactAssociationSet = v.InferOutput<typeof CompactAssociationSetSchema>

export const AssociationResultsSchema = v.pipe(
  v.intersect([
    SearchResultSchema,
    v.partial(
      v.object({
        associations: v.pipe(
          v.array(AssociationSchema),
          v.description('Complete representation of full association object, plus evidence'),
        ),
        compact_associations: v.pipe(
          v.array(CompactAssociationSetSchema),
          v.description(
            'Compact representation in which objects (e.g. phenotypes) are collected for subject-predicate pairs',
          ),
        ),
        objects: v.pipe(v.array(v.string()), v.description('List of distinct objects used')),
      }),
    ),
  ]),
  v.metadata({ ref: 'AssociationResults' }),
)

export type AssociationResults = v.InferOutput<typeof AssociationResultsSchema>

export const AutocompleteResultSchema = v.pipe(
  v.partial(
    v.object({
      category: v.pipe(v.array(v.string()), v.description('node categories')),
      equivalent_ids: v.pipe(v.array(v.string()), v.description('Equivalent IDs')),
      has_highlight: v.pipe(
        v.boolean(),
        v.description('True if highlight can be interpreted as html, else False'),
      ),
      highlight: v.pipe(v.string(), v.description('solr highlight')),
      id: v.pipe(v.string(), v.description('curie formatted id')),
      label: v.pipe(v.array(v.string()), v.description('primary label (rdfs:label)')),
      match: v.pipe(
        v.string(),
        v.description('matched part of document (may be primary label, synonym, id, etc)'),
      ),
      taxon: v.pipe(v.string(), v.description('taxon as NCBITaxon curie')),
      taxon_label: v.pipe(v.string(), v.description('taxon label')),
    }),
  ),
  v.metadata({ ref: 'AutocompleteResult' }),
)

export type AutocompleteResult = v.InferOutput<typeof AutocompleteResultSchema>

export const AutocompleteResultsSchema = v.pipe(
  v.partial(
    v.object({
      docs: v.pipe(
        v.array(AutocompleteResultSchema),
        v.description('list of AutocompleteResult docs'),
      ),
    }),
  ),
  v.metadata({ ref: 'AutocompleteResults' }),
)

export type AutocompleteResults = v.InferOutput<typeof AutocompleteResultsSchema>

export const BioObjectSchema = v.pipe(
  v.intersect([
    NamedObjectSchema,
    v.partial(
      v.object({
        association_counts: v.pipe(v.object({}), v.description('association counts')),
        taxon: v.pipe(TaxonSchema, v.description('Taxon to which the object belongs')),
        xrefs: v.pipe(
          v.array(v.string()),
          v.description(
            'Database cross-references. These are usually CURIEs, but may also be URLs. E.g. ENSEMBL:ENSG00000099940 ',
          ),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'BioObject' }),
)

export type BioObject = v.InferOutput<typeof BioObjectSchema>

export const CompareInputSchema = v.pipe(
  v.partial(
    v.object({
      query_ids: v.pipe(
        v.array(
          v.pipe(
            v.array(v.pipe(v.string(), v.description('curie formatted id'))),
            v.description('list of ids'),
          ),
        ),
        v.description('list of query profiles'),
      ),
      reference_ids: v.pipe(
        v.array(v.pipe(v.string(), v.description('curie formatted id'))),
        v.description('list of ids'),
      ),
    }),
  ),
  v.metadata({ ref: 'CompareInput' }),
)

export type CompareInput = v.InferOutput<typeof CompareInputSchema>

export const D2PAssociationSchema = v.pipe(
  v.intersect([
    AssociationSchema,
    v.partial(
      v.object({
        frequency: v.pipe(
          EntityReferenceSchema,
          v.description('Frequency of phenotype in patients with disease'),
        ),
        onset: v.pipe(
          EntityReferenceSchema,
          v.description('Onset of phenotype in disease process'),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'D2PAssociation' }),
)

export type D2PAssociation = v.InferOutput<typeof D2PAssociationSchema>

export const D2PAssociationResultsSchema = v.pipe(
  v.intersect([
    SearchResultSchema,
    v.partial(
      v.object({
        associations: v.pipe(
          v.array(D2PAssociationSchema),
          v.description(
            'Complete representation of full disease to phenotype association, plus evidence',
          ),
        ),
        compact_associations: v.pipe(
          v.array(CompactAssociationSetSchema),
          v.description(
            'Compact representation in which objects (e.g. phenotypes) are collected for subject-predicate pairs',
          ),
        ),
        objects: v.pipe(v.array(v.string()), v.description('List of distinct objects used')),
      }),
    ),
  ]),
  v.metadata({ ref: 'D2PAssociationResults' }),
)

export type D2PAssociationResults = v.InferOutput<typeof D2PAssociationResultsSchema>

export const TokenSchema = v.pipe(
  v.partial(
    v.object({
      categories: v.pipe(v.array(v.string()), v.description('entity categories')),
      id: v.pipe(v.string(), v.description('The CURIE for the entity or token')),
      terms: v.pipe(v.array(v.string()), v.description('terms')),
    }),
  ),
  v.metadata({ ref: 'Token' }),
)

export type Token = v.InferOutput<typeof TokenSchema>

export const SpanSchema = v.pipe(
  v.partial(
    v.object({
      end: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('end of span text relative to content'),
      ),
      start: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('start of span text relative to content'),
      ),
      text: v.pipe(v.string(), v.description('span text')),
      token: v.pipe(
        v.array(TokenSchema),
        v.description('A token or entity extracted from the span text'),
      ),
    }),
  ),
  v.metadata({ ref: 'Span' }),
)

export type Span = v.InferOutput<typeof SpanSchema>

export const EntityAnnotationResultSchema = v.pipe(
  v.object({
    content: v.optional(v.string(), 'The content from which the entities are extracted from'),
    spans: v.optional(v.pipe(v.array(SpanSchema), v.description('A marked-up span of text'))),
  }),
  v.metadata({ ref: 'EntityAnnotationResult' }),
)

export type EntityAnnotationResult = v.InferOutput<typeof EntityAnnotationResultSchema>

export const FeatureSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('curie formatted id')),
      isPresent: v.pipe(v.boolean(), v.description('is the feature present')),
      label: v.pipe(v.string(), v.description('curie formatted id')),
      type: v.pipe(v.string(), v.description('feature type (only phenotype supported)')),
    }),
  ),
  v.metadata({ ref: 'Feature' }),
)

export type Feature = v.InferOutput<typeof FeatureSchema>

export const IcNodeSchema = v.pipe(
  v.intersect([
    NodeSchema,
    v.partial(v.object({ IC: v.pipe(v.number(), v.description('Information content')) })),
  ]),
  v.metadata({ ref: 'IcNode' }),
)

export type IcNode = v.InferOutput<typeof IcNodeSchema>

export const LayAutocompleteSchema = v.pipe(
  v.partial(
    v.object({
      highlight: v.pipe(v.string(), v.description('solr highlight')),
      id: v.pipe(v.string(), v.description('curie formatted id')),
      label: v.pipe(v.string(), v.description('primary label (rdfs:label)')),
      matched_synonym: v.pipe(v.string(), v.description('matched synonym')),
    }),
  ),
  v.metadata({ ref: 'LayAutocomplete' }),
)

export type LayAutocomplete = v.InferOutput<typeof LayAutocompleteSchema>

export const LayResultsSchema = v.pipe(
  v.partial(
    v.object({
      results: v.pipe(
        v.array(LayAutocompleteSchema),
        v.description('list of AutocompleteResult docs'),
      ),
    }),
  ),
  v.metadata({ ref: 'LayResults' }),
)

export type LayResults = v.InferOutput<typeof LayResultsSchema>

export const VariantSetSchema = v.pipe(
  v.object({
    body: v.pipe(v.string(), v.description('Article content')),
    category: v.optional(v.string()),
    category_id: v.optional(v.pipe(v.number(), v.integer())),
    id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The unique identifier of a variant set'),
      ),
    ),
    pub_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    title: v.pipe(v.string(), v.description('Article title')),
  }),
  v.metadata({ ref: 'variant_set' }),
)

export type VariantSet = v.InferOutput<typeof VariantSetSchema>

export const PageOfVariantSetsSchema = v.pipe(
  v.intersect([APageOfResultsSchema, v.partial(v.object({ items: v.array(VariantSetSchema) }))]),
  v.metadata({ ref: 'Page_of_variant_sets' }),
)

export type PageOfVariantSets = v.InferOutput<typeof PageOfVariantSetsSchema>

export const PairwiseMatchSchema = v.pipe(
  v.partial(
    v.object({
      lcs: v.pipe(IcNodeSchema, v.description('lowest common subsumer')),
      match: v.pipe(IcNodeSchema, v.description('match id')),
      reference: v.pipe(IcNodeSchema, v.description('reference id')),
    }),
  ),
  v.metadata({ ref: 'PairwiseMatch' }),
)

export type PairwiseMatch = v.InferOutput<typeof PairwiseMatchSchema>

export const SeqSchema = v.pipe(
  v.intersect([
    BioObjectSchema,
    v.partial(
      v.object({
        alphabet: v.pipe(v.string(), v.description('one of: DNA, RNA or AA')),
        md5checksum: v.pipe(v.string(), v.description('checksum')),
        residues: v.pipe(v.string(), v.description('string representing sequence of residues')),
        seqlen: v.pipe(v.string(), v.description('length of sequence')),
      }),
    ),
  ]),
  v.metadata({ ref: 'Seq' }),
)

export type Seq = v.InferOutput<typeof SeqSchema>

export const SequencePositionSchema = v.pipe(
  v.partial(v.object({ position: v.pipe(v.number(), v.integer()), reference: v.string() })),
  v.metadata({ ref: 'SequencePosition' }),
)

export type SequencePosition = v.InferOutput<typeof SequencePositionSchema>

export const SequenceLocationSchema = v.pipe(
  v.intersect([
    BioObjectSchema,
    v.partial(
      v.object({
        end: SequencePositionSchema,
        phase: v.pipe(v.number(), v.integer()),
        score: v.pipe(v.number(), v.integer()),
        start: SequencePositionSchema,
        strand: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("Strand direction: 1=='+', -1=='-', 0 or null infers unknown."),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'SequenceLocation' }),
)

export type SequenceLocation = v.InferOutput<typeof SequenceLocationSchema>

export const SequenceFeatureSchema = v.pipe(
  v.intersect([
    BioObjectSchema,
    v.partial(
      v.object({
        homology_associations: v.array(AssociationSchema),
        locations: v.array(SequenceLocationSchema),
        seq: SeqSchema,
      }),
    ),
  ]),
  v.metadata({ ref: 'SequenceFeature' }),
)

export type SequenceFeature = v.InferOutput<typeof SequenceFeatureSchema>

export const TypedNodeSchema = v.pipe(
  v.intersect([
    NodeSchema,
    v.partial(
      v.object({
        taxon: v.pipe(NodeSchema, v.description('taxon')),
        type: v.pipe(v.string(), v.description('node type (eg phenotype, disease)')),
      }),
    ),
  ]),
  v.metadata({ ref: 'TypedNode' }),
)

export type TypedNode = v.InferOutput<typeof TypedNodeSchema>

export const SimMatchSchema = v.pipe(
  v.intersect([
    TypedNodeSchema,
    v.partial(
      v.object({
        pairwise_match: v.array(
          v.pipe(PairwiseMatchSchema, v.description('list of pairwise matches')),
        ),
        rank: v.pipe(v.string(), v.description('rank')),
        score: v.pipe(v.number(), v.description('sim score')),
        significance: v.pipe(v.string(), v.description('p-value')),
      }),
    ),
  ]),
  v.metadata({ ref: 'SimMatch' }),
)

export type SimMatch = v.InferOutput<typeof SimMatchSchema>

export const SimMetadataSchema = v.pipe(
  v.partial(v.object({ max_max_ic: v.pipe(v.number(), v.description('max IC')) })),
  v.metadata({ ref: 'SimMetadata' }),
)

export type SimMetadata = v.InferOutput<typeof SimMetadataSchema>

export const SimQuerySchema = v.pipe(
  v.partial(
    v.object({
      ids: v.array(v.pipe(NodeSchema, v.description('list of ids'))),
      negated_ids: v.array(v.pipe(NodeSchema, v.description('list of ids'))),
      reference: v.pipe(
        TypedNodeSchema,
        v.description('reference individual or class (eg gene, disease)'),
      ),
      target_ids: v.array(v.array(v.pipe(NodeSchema, v.description('query ids')))),
      unresolved_ids: v.pipe(
        v.array(v.pipe(v.string(), v.description('curie formatted id'))),
        v.description('list of unresolved ids'),
      ),
    }),
  ),
  v.metadata({ ref: 'SimQuery' }),
)

export type SimQuery = v.InferOutput<typeof SimQuerySchema>

export const SimResultSchema = v.pipe(
  v.partial(
    v.object({
      matches: v.array(v.pipe(SimMatchSchema, v.description('list of matches'))),
      metadata: SimMetadataSchema,
      query: SimQuerySchema,
    }),
  ),
  v.metadata({ ref: 'SimResult' }),
)

export type SimResult = v.InferOutput<typeof SimResultSchema>

export const SufficiencyOutputSchema = v.pipe(
  v.partial(
    v.object({
      categorical_score: v.pipe(v.number(), v.description('categorical score')),
      scaled_score: v.pipe(v.number(), v.description('scaled score')),
      simple_score: v.pipe(v.number(), v.description('simple score')),
    }),
  ),
  v.metadata({ ref: 'SufficiencyOutput' }),
)

export type SufficiencyOutput = v.InferOutput<typeof SufficiencyOutputSchema>

export const SufficiencyPostInputSchema = v.pipe(
  v.partial(
    v.object({
      features: v.pipe(v.array(FeatureSchema), v.description('list of features')),
      id: v.pipe(v.string(), v.description('curie formatted id')),
    }),
  ),
  v.metadata({ ref: 'SufficiencyPostInput' }),
)

export type SufficiencyPostInput = v.InferOutput<typeof SufficiencyPostInputSchema>

export const MmeSchema = v.pipe(v.partial(v.object({})), v.metadata({ ref: 'mme' }))

export type Mme = v.InferOutput<typeof MmeSchema>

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
