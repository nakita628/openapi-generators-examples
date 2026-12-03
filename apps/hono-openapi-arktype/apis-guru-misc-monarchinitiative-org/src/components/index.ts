import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const APageOfResultsSchema = type({
  'page?': type('number.integer').describe('Number of this page of results'),
  'pages?': type('number.integer').describe('Total number of pages of results'),
  'per_page?': type('number.integer').describe('Number of items per page of results'),
  'total?': type('number.integer').describe('Total number of results'),
}).configure({ ref: 'A_page_of_results' })

export type APageOfResults = typeof APageOfResultsSchema.infer

export const AbstractPropertyValueSchema = type({
  'pred?': type('string').describe('predicate (attribute) part'),
  'val?': type('string').describe('value part'),
  'xrefs?': type('string[]').describe('Xrefs provenance for property-value'),
}).configure({ ref: 'AbstractPropertyValue' })

export type AbstractPropertyValue = typeof AbstractPropertyValueSchema.infer

export const NamedObjectCoreSchema = type({
  'category?': type(type('string').describe('Type of object')).array(),
  id: type('string').describe('ID or CURIE e.g. MGI:1201606'),
  'iri?': type('string').describe('IRI'),
  'label?': type('string').describe('RDFS Label'),
}).configure({ ref: 'NamedObjectCore' })

export type NamedObjectCore = typeof NamedObjectCoreSchema.infer

export const SynonymPropertyValueSchema = type(AbstractPropertyValueSchema)
  .and(type({}))
  .configure({ ref: 'SynonymPropertyValue' })

export type SynonymPropertyValue = typeof SynonymPropertyValueSchema.infer

export const NamedObjectSchema = type(NamedObjectCoreSchema)
  .and(
    type({
      'consider?': type(
        type('string').describe('Potential replacement object (if named object is obsoleted)'),
      ).array(),
      'deprecated?': type('boolean').describe('True if the node is deprecated/obsoleted.'),
      'description?': type('string').describe(
        'Descriptive text for the entity. For ontology classes, this will be a definition.',
      ),
      'replaced_by?': type(
        type('string').describe('Direct 1:1 replacement (if named object is obsoleted)'),
      ).array(),
      'synonyms?': type(SynonymPropertyValueSchema)
        .array()
        .describe('list of synonyms or alternate labels'),
      'types?': type(type('string').describe('Type of object (direct)')).array(),
    }),
  )
  .configure({ ref: 'NamedObject' })

export type NamedObject = typeof NamedObjectSchema.infer

export const RelationSchema = type(NamedObjectSchema).and(type({})).configure({ ref: 'Relation' })

export type Relation = typeof RelationSchema.infer

export const AnnotationExtensionSchema = type({
  'filler?': NamedObjectSchema.describe(
    'Extension interpreted as OWL expression (r1 some r2 some .. some filler).',
  ),
  'relation_chain?': type(RelationSchema)
    .array()
    .describe('Relationship type. If more than one value, interpreted as chain'),
}).configure({ ref: 'AnnotationExtension' })

export type AnnotationExtension = typeof AnnotationExtensionSchema.infer

export const EdgeSchema = type({
  'meta?': type({}).describe('metadata about the Edge'),
  'obj?': type('string').describe('Object (target) Node ID'),
  'pred?': type('string').describe('Predicate (relation) ID'),
  'sub?': type('string').describe('Subject (source) Node ID'),
}).configure({ ref: 'Edge' })

export type Edge = typeof EdgeSchema.infer

export const NodeSchema = type({
  id: type('string').describe('ID or CURIE e.g. MGI:1201606'),
  'label?': type('string').describe('RDFS Label'),
}).configure({ ref: 'Node' })

export type Node = typeof NodeSchema.infer

export const GraphSchema = type({
  'edges?': type(EdgeSchema).array().describe('All edges in graph'),
  'nodes?': type(NodeSchema).array().describe('All nodes in graph'),
}).configure({ ref: 'Graph' })

export type Graph = typeof GraphSchema.infer

export const EntityReferenceSchema = type({
  'id?': type('string').describe('ID or CURIE e.g. MGI:1201606'),
  'label?': type('string').describe('RDFS Label'),
}).configure({ ref: 'EntityReference' })

export type EntityReference = typeof EntityReferenceSchema.infer

export const TaxonSchema = type({
  'id?': type('string').describe('CURIE ID, e.g. NCBITaxon:9606'),
  'label?': type('string').describe('RDFS Label'),
}).configure({ ref: 'Taxon' })

export type Taxon = typeof TaxonSchema.infer

export const BioObjectCoreSchema = type(NamedObjectCoreSchema)
  .and(type({ 'taxon?': TaxonSchema.describe('Taxon to which the object belongs') }))
  .configure({ ref: 'BioObjectCore' })

export type BioObjectCore = typeof BioObjectCoreSchema.infer

export const RelationRefSchema = type(NamedObjectCoreSchema)
  .and(type({ 'inverse?': type('boolean').describe('is relation inverted') }))
  .configure({ ref: 'RelationRef' })

export type RelationRef = typeof RelationRefSchema.infer

export const AssociationSchema = type({
  'evidence_graph?': GraphSchema.describe(
    'An indirect association is a join between two or more direct assocations, e.g. gene to disease via ortholog. We record the full set of associations as a graph object',
  ),
  'evidence_types?': type(EntityReferenceSchema).array().describe('Evidence types (ECO classes)'),
  id: type('string').describe('Association/annotation unique ID'),
  'negated?': type('boolean').describe('True if association is negated'),
  object: BioObjectCoreSchema.describe(
    'Object (sensu RDF), aka target, e.g. HP:0000448, MP:0002109, DOID:14330',
  ),
  'object_eq?': type('string[]').describe('Equivalent identifiers to object node'),
  'object_extensions?': type(
    AnnotationExtensionSchema.describe(
      'Additional properties of the object in the context of this association. See http://www.biomedcentral.com/1471-2105/15/155',
    ),
  ).array(),
  'provided_by?': type('string[]').describe('Provider of association, e.g. Orphanet, ClinVar'),
  'publications?': type(EntityReferenceSchema)
    .array()
    .describe('Publications supporting association, extracted from evidence graph'),
  'qualifiers?': type('string[]').describe('Qualifier on the association'),
  relation: RelationRefSchema.describe('Relationship type connecting subject and object'),
  'slim?': type('string[]').describe('Objects mapped to a slim'),
  subject: BioObjectCoreSchema.describe(
    'Subject of association (what it is about), e.g. ClinVar:nnn, MGI:1201606',
  ),
  'subject_eq?': type('string[]').describe('Equivalent identifiers to subject node'),
  'subject_extensions?': type(
    AnnotationExtensionSchema.describe(
      'Additional properties of the subject in the context of this association.',
    ),
  ).array(),
  'type?': type('string').describe('Type of association, e.g. gene-phenotype'),
}).configure({ ref: 'Association' })

export type Association = typeof AssociationSchema.infer

export const SearchResultSchema = type({
  'docs?': type(type({})).array().describe('solr docs'),
  'facet_counts?': type({}).describe('Mapping between field names and association counts'),
  'highlighting?': type({}).describe('Mapping between id and solr highlight'),
  'numFound?': type('number.integer').describe('total number of associations matching query'),
}).configure({ ref: 'SearchResult' })

export type SearchResult = typeof SearchResultSchema.infer

export const CompactAssociationSetSchema = type({
  objects: type('string[]').describe(
    'List of O, for a given (S,R) pair, yielding (S,R,O) triples. E.g. list of MPs for (MGI:nnn, has_phenotype)',
  ),
  relation: type('string').describe('Relationship type connecting subject and object list'),
  subject: type('string').describe('Subject of association (what it is about), e.g. MGI:1201606'),
}).configure({ ref: 'CompactAssociationSet' })

export type CompactAssociationSet = typeof CompactAssociationSetSchema.infer

export const AssociationResultsSchema = type(SearchResultSchema)
  .and(
    type({
      'associations?': type(AssociationSchema)
        .array()
        .describe('Complete representation of full association object, plus evidence'),
      'compact_associations?': type(CompactAssociationSetSchema)
        .array()
        .describe(
          'Compact representation in which objects (e.g. phenotypes) are collected for subject-predicate pairs',
        ),
      'objects?': type('string[]').describe('List of distinct objects used'),
    }),
  )
  .configure({ ref: 'AssociationResults' })

export type AssociationResults = typeof AssociationResultsSchema.infer

export const AutocompleteResultSchema = type({
  'category?': type('string[]').describe('node categories'),
  'equivalent_ids?': type('string[]').describe('Equivalent IDs'),
  'has_highlight?': type('boolean').describe(
    'True if highlight can be interpreted as html, else False',
  ),
  'highlight?': type('string').describe('solr highlight'),
  'id?': type('string').describe('curie formatted id'),
  'label?': type('string[]').describe('primary label (rdfs:label)'),
  'match?': type('string').describe(
    'matched part of document (may be primary label, synonym, id, etc)',
  ),
  'taxon?': type('string').describe('taxon as NCBITaxon curie'),
  'taxon_label?': type('string').describe('taxon label'),
}).configure({ ref: 'AutocompleteResult' })

export type AutocompleteResult = typeof AutocompleteResultSchema.infer

export const AutocompleteResultsSchema = type({
  'docs?': type(AutocompleteResultSchema).array().describe('list of AutocompleteResult docs'),
}).configure({ ref: 'AutocompleteResults' })

export type AutocompleteResults = typeof AutocompleteResultsSchema.infer

export const BioObjectSchema = type(NamedObjectSchema)
  .and(
    type({
      'association_counts?': type({}).describe('association counts'),
      'taxon?': TaxonSchema.describe('Taxon to which the object belongs'),
      'xrefs?': type('string[]').describe(
        'Database cross-references. These are usually CURIEs, but may also be URLs. E.g. ENSEMBL:ENSG00000099940 ',
      ),
    }),
  )
  .configure({ ref: 'BioObject' })

export type BioObject = typeof BioObjectSchema.infer

export const CompareInputSchema = type({
  'query_ids?': type(
    type(type('string').describe('curie formatted id')).array().describe('list of ids'),
  )
    .array()
    .describe('list of query profiles'),
  'reference_ids?': type(type('string').describe('curie formatted id'))
    .array()
    .describe('list of ids'),
}).configure({ ref: 'CompareInput' })

export type CompareInput = typeof CompareInputSchema.infer

export const D2PAssociationSchema = type(AssociationSchema)
  .and(
    type({
      'frequency?': EntityReferenceSchema.describe(
        'Frequency of phenotype in patients with disease',
      ),
      'onset?': EntityReferenceSchema.describe('Onset of phenotype in disease process'),
    }),
  )
  .configure({ ref: 'D2PAssociation' })

export type D2PAssociation = typeof D2PAssociationSchema.infer

export const D2PAssociationResultsSchema = type(SearchResultSchema)
  .and(
    type({
      'associations?': type(D2PAssociationSchema)
        .array()
        .describe(
          'Complete representation of full disease to phenotype association, plus evidence',
        ),
      'compact_associations?': type(CompactAssociationSetSchema)
        .array()
        .describe(
          'Compact representation in which objects (e.g. phenotypes) are collected for subject-predicate pairs',
        ),
      'objects?': type('string[]').describe('List of distinct objects used'),
    }),
  )
  .configure({ ref: 'D2PAssociationResults' })

export type D2PAssociationResults = typeof D2PAssociationResultsSchema.infer

export const TokenSchema = type({
  'categories?': type('string[]').describe('entity categories'),
  'id?': type('string').describe('The CURIE for the entity or token'),
  'terms?': type('string[]').describe('terms'),
}).configure({ ref: 'Token' })

export type Token = typeof TokenSchema.infer

export const SpanSchema = type({
  'end?': type('number.integer').describe('end of span text relative to content'),
  'start?': type('number.integer').describe('start of span text relative to content'),
  'text?': type('string').describe('span text'),
  'token?': type(TokenSchema).array().describe('A token or entity extracted from the span text'),
}).configure({ ref: 'Span' })

export type Span = typeof SpanSchema.infer

export const EntityAnnotationResultSchema = type({
  'content?': 'string',
  'spans?': type(SpanSchema).array().describe('A marked-up span of text'),
}).configure({ ref: 'EntityAnnotationResult' })

export type EntityAnnotationResult = typeof EntityAnnotationResultSchema.infer

export const FeatureSchema = type({
  'id?': type('string').describe('curie formatted id'),
  'isPresent?': type('boolean').describe('is the feature present'),
  'label?': type('string').describe('curie formatted id'),
  'type?': type('string').describe('feature type (only phenotype supported)'),
}).configure({ ref: 'Feature' })

export type Feature = typeof FeatureSchema.infer

export const IcNodeSchema = type(NodeSchema)
  .and(type({ 'IC?': type('number').describe('Information content') }))
  .configure({ ref: 'IcNode' })

export type IcNode = typeof IcNodeSchema.infer

export const LayAutocompleteSchema = type({
  'highlight?': type('string').describe('solr highlight'),
  'id?': type('string').describe('curie formatted id'),
  'label?': type('string').describe('primary label (rdfs:label)'),
  'matched_synonym?': type('string').describe('matched synonym'),
}).configure({ ref: 'LayAutocomplete' })

export type LayAutocomplete = typeof LayAutocompleteSchema.infer

export const LayResultsSchema = type({
  'results?': type(LayAutocompleteSchema).array().describe('list of AutocompleteResult docs'),
}).configure({ ref: 'LayResults' })

export type LayResults = typeof LayResultsSchema.infer

export const VariantSetSchema = type({
  body: type('string').describe('Article content'),
  'category?': 'string',
  'category_id?': 'number.integer',
  'id?': type('number.integer').describe('The unique identifier of a variant set'),
  'pub_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  title: type('string').describe('Article title'),
}).configure({ ref: 'variant_set' })

export type VariantSet = typeof VariantSetSchema.infer

export const PageOfVariantSetsSchema = type(APageOfResultsSchema)
  .and(type({ 'items?': type(VariantSetSchema).array() }))
  .configure({ ref: 'Page_of_variant_sets' })

export type PageOfVariantSets = typeof PageOfVariantSetsSchema.infer

export const PairwiseMatchSchema = type({
  'lcs?': IcNodeSchema.describe('lowest common subsumer'),
  'match?': IcNodeSchema.describe('match id'),
  'reference?': IcNodeSchema.describe('reference id'),
}).configure({ ref: 'PairwiseMatch' })

export type PairwiseMatch = typeof PairwiseMatchSchema.infer

export const SeqSchema = type(BioObjectSchema)
  .and(
    type({
      'alphabet?': type('string').describe('one of: DNA, RNA or AA'),
      'md5checksum?': type('string').describe('checksum'),
      'residues?': type('string').describe('string representing sequence of residues'),
      'seqlen?': type('string').describe('length of sequence'),
    }),
  )
  .configure({ ref: 'Seq' })

export type Seq = typeof SeqSchema.infer

export const SequencePositionSchema = type({
  'position?': 'number.integer',
  'reference?': 'string',
}).configure({ ref: 'SequencePosition' })

export type SequencePosition = typeof SequencePositionSchema.infer

export const SequenceLocationSchema = type(BioObjectSchema)
  .and(
    type({
      'end?': SequencePositionSchema,
      'phase?': 'number.integer',
      'score?': 'number.integer',
      'start?': SequencePositionSchema,
      'strand?': type('number.integer').describe(
        "Strand direction: 1=='+', -1=='-', 0 or null infers unknown.",
      ),
    }),
  )
  .configure({ ref: 'SequenceLocation' })

export type SequenceLocation = typeof SequenceLocationSchema.infer

export const SequenceFeatureSchema = type(BioObjectSchema)
  .and(
    type({
      'homology_associations?': type(AssociationSchema).array(),
      'locations?': type(SequenceLocationSchema).array(),
      'seq?': SeqSchema,
    }),
  )
  .configure({ ref: 'SequenceFeature' })

export type SequenceFeature = typeof SequenceFeatureSchema.infer

export const TypedNodeSchema = type(NodeSchema)
  .and(
    type({
      'taxon?': NodeSchema.describe('taxon'),
      'type?': type('string').describe('node type (eg phenotype, disease)'),
    }),
  )
  .configure({ ref: 'TypedNode' })

export type TypedNode = typeof TypedNodeSchema.infer

export const SimMatchSchema = type(TypedNodeSchema)
  .and(
    type({
      'pairwise_match?': type(PairwiseMatchSchema.describe('list of pairwise matches')).array(),
      'rank?': type('string').describe('rank'),
      'score?': type('number').describe('sim score'),
      'significance?': type('string').describe('p-value'),
    }),
  )
  .configure({ ref: 'SimMatch' })

export type SimMatch = typeof SimMatchSchema.infer

export const SimMetadataSchema = type({
  'max_max_ic?': type('number').describe('max IC'),
}).configure({ ref: 'SimMetadata' })

export type SimMetadata = typeof SimMetadataSchema.infer

export const SimQuerySchema = type({
  'ids?': type(NodeSchema.describe('list of ids')).array(),
  'negated_ids?': type(NodeSchema.describe('list of ids')).array(),
  'reference?': TypedNodeSchema.describe('reference individual or class (eg gene, disease)'),
  'target_ids?': type(type(NodeSchema.describe('query ids')).array()).array(),
  'unresolved_ids?': type(type('string').describe('curie formatted id'))
    .array()
    .describe('list of unresolved ids'),
}).configure({ ref: 'SimQuery' })

export type SimQuery = typeof SimQuerySchema.infer

export const SimResultSchema = type({
  'matches?': type(SimMatchSchema.describe('list of matches')).array(),
  'metadata?': SimMetadataSchema,
  'query?': SimQuerySchema,
}).configure({ ref: 'SimResult' })

export type SimResult = typeof SimResultSchema.infer

export const SufficiencyOutputSchema = type({
  'categorical_score?': type('number').describe('categorical score'),
  'scaled_score?': type('number').describe('scaled score'),
  'simple_score?': type('number').describe('simple score'),
}).configure({ ref: 'SufficiencyOutput' })

export type SufficiencyOutput = typeof SufficiencyOutputSchema.infer

export const SufficiencyPostInputSchema = type({
  'features?': type(FeatureSchema).array().describe('list of features'),
  'id?': type('string').describe('curie formatted id'),
}).configure({ ref: 'SufficiencyPostInput' })

export type SufficiencyPostInput = typeof SufficiencyPostInputSchema.infer

export const MmeSchema = type({}).configure({ ref: 'mme' })

export type Mme = typeof MmeSchema.infer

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
