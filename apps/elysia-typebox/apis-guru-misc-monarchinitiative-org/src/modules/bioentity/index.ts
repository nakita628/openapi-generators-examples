import { Elysia, t } from 'elysia'
import {
  AbstractPropertyValueSchema,
  AnnotationExtensionSchema,
  AssociationSchema,
  AssociationResultsSchema,
  BioObjectSchema,
  BioObjectCoreSchema,
  CompactAssociationSetSchema,
  D2PAssociationSchema,
  D2PAssociationResultsSchema,
  EdgeSchema,
  EntityReferenceSchema,
  GraphSchema,
  NamedObjectSchema,
  NamedObjectCoreSchema,
  NodeSchema,
  RelationSchema,
  RelationRefSchema,
  SearchResultSchema,
  SynonymPropertyValueSchema,
  TaxonSchema,
} from '../../components/schemas'
import { BioentityModel } from './model'

export const bioentity = new Elysia()
  .model({
    AbstractPropertyValue: AbstractPropertyValueSchema,
    AnnotationExtension: AnnotationExtensionSchema,
    Association: AssociationSchema,
    AssociationResults: AssociationResultsSchema,
    BioObject: BioObjectSchema,
    BioObjectCore: BioObjectCoreSchema,
    CompactAssociationSet: CompactAssociationSetSchema,
    D2PAssociation: D2PAssociationSchema,
    D2PAssociationResults: D2PAssociationResultsSchema,
    Edge: EdgeSchema,
    EntityReference: EntityReferenceSchema,
    Graph: GraphSchema,
    NamedObject: NamedObjectSchema,
    NamedObjectCore: NamedObjectCoreSchema,
    Node: NodeSchema,
    Relation: RelationSchema,
    RelationRef: RelationRefSchema,
    SearchResult: SearchResultSchema,
    SynonymPropertyValue: SynonymPropertyValueSchema,
    Taxon: TaxonSchema,
  })
  .get('/bioentity/anatomy/:id/genes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_anatomy_gene_associationsParams,
    query: BioentityModel.get_anatomy_gene_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns genes associated with a given anatomy',
      operationId: 'get_anatomy_gene_associations',
    },
  })
  .get('/bioentity/anatomy/:id/genes/:taxid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_anatomy_gene_by_taxon_associationsParams,
    query: BioentityModel.get_anatomy_gene_by_taxon_associationsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns gene IDs for all genes associated with a given anatomy, filtered by taxon',
      description: 'For example, + NCBITaxon:10090 (mouse)',
      operationId: 'get_anatomy_gene_by_taxon_associations',
    },
  })
  .get('/bioentity/case/:id/diseases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_case_disease_associationsParams,
    query: BioentityModel.get_case_disease_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns diseases associated with a case',
      operationId: 'get_case_disease_associations',
    },
  })
  .get('/bioentity/case/:id/genotypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_case_genotype_associationsParams,
    query: BioentityModel.get_case_genotype_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns genotypes associated with a case',
      operationId: 'get_case_genotype_associations',
    },
  })
  .get('/bioentity/case/:id/models', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_case_model_associationsParams,
    query: BioentityModel.get_case_model_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns models associated with a case',
      operationId: 'get_case_model_associations',
    },
  })
  .get('/bioentity/case/:id/phenotypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_case_phenotype_associationsParams,
    query: BioentityModel.get_case_phenotype_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns phenotypes associated with a case',
      operationId: 'get_case_phenotype_associations',
    },
  })
  .get('/bioentity/case/:id/variants', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_case_variant_associationsParams,
    query: BioentityModel.get_case_variant_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns variants associated with a case',
      operationId: 'get_case_variant_associations',
    },
  })
  .get('/bioentity/disease/:id/cases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_disease_case_associationsParams,
    query: BioentityModel.get_disease_case_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns cases associated with a disease',
      operationId: 'get_disease_case_associations',
    },
  })
  .get('/bioentity/disease/:id/genes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_disease_gene_associationsParams,
    query: BioentityModel.get_disease_gene_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns genes associated with a disease',
      operationId: 'get_disease_gene_associations',
    },
  })
  .get('/bioentity/disease/:id/genotypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_disease_genotype_associationsParams,
    query: BioentityModel.get_disease_genotype_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns genotypes associated with a disease',
      operationId: 'get_disease_genotype_associations',
    },
  })
  .get('/bioentity/disease/:id/models', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_disease_model_associationsParams,
    query: BioentityModel.get_disease_model_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns associations to models of the disease',
      description:
        'In the association object returned, the subject will be the disease, and the object will be the model.\nThe model may be a gene or genetic element.\n\nIf the query disease is a general class, the association subject may be to a specific disease.\n\nIn some cases the association will be *direct*, for example if a paper asserts a genotype is a model of a disease.\n\nIn other cases, the association will be *indirect*, for\nexample, chaining over orthology. In these cases the chain\nwill be reflected in the *evidence graph*\n\n* TODO: provide hook into owlsim for dynamic computation of models by similarity',
      operationId: 'get_disease_model_associations',
    },
  })
  .get('/bioentity/disease/:id/models/:taxon', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_disease_model_taxon_associationsParams,
    query: BioentityModel.get_disease_model_taxon_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns associations to models of the disease constrained by taxon',
      description: 'See /disease/<id>/models route for full details',
      operationId: 'get_disease_model_taxon_associations',
    },
  })
  .get('/bioentity/disease/:id/pathways', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_disease_pathway_associationsParams,
    query: BioentityModel.get_disease_pathway_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns pathways associated with a disease',
      operationId: 'get_disease_pathway_associations',
    },
  })
  .get('/bioentity/disease/:id/phenotypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_disease_phenotype_associationsParams,
    query: BioentityModel.get_disease_phenotype_associationsQuery,
    response: { 200: 'D2PAssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns phenotypes associated with disease',
      operationId: 'get_disease_phenotype_associations',
    },
  })
  .get('/bioentity/disease/:id/publications', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_disease_publication_associationsParams,
    query: BioentityModel.get_disease_publication_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns publications associated with a disease',
      operationId: 'get_disease_publication_associations',
    },
  })
  .get('/bioentity/disease/:id/treatment', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_disease_substance_associationsParams,
    query: BioentityModel.get_disease_substance_associationsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns substances associated with a disease',
      description: 'e.g. drugs or small molecules used to treat',
      operationId: 'get_disease_substance_associations',
    },
  })
  .get('/bioentity/disease/:id/variants', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_disease_variant_associationsParams,
    query: BioentityModel.get_disease_variant_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns variants associated with a disease',
      operationId: 'get_disease_variant_associations',
    },
  })
  .get('/bioentity/function/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_function_associationsParams,
    query: BioentityModel.get_function_associationsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns annotations associated to a function term',
      operationId: 'get_function_associations',
    },
  })
  .get('/bioentity/function/:id/genes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_function_gene_associationsParams,
    query: BioentityModel.get_function_gene_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns genes associated to a GO term',
      operationId: 'get_function_gene_associations',
    },
  })
  .get('/bioentity/function/:id/publications', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_function_publication_associationsParams,
    query: BioentityModel.get_function_publication_associationsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns publications associated to a GO term',
      operationId: 'get_function_publication_associations',
    },
  })
  .get('/bioentity/function/:id/taxons', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_function_taxon_associationsParams,
    query: BioentityModel.get_function_taxon_associationsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns taxons associated to a GO term',
      operationId: 'get_function_taxon_associations',
    },
  })
  .get('/bioentity/gene/:id/anatomy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_gene_anatomy_associationsParams,
    query: BioentityModel.get_gene_anatomy_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns anatomical entities associated with a gene',
      operationId: 'get_gene_anatomy_associations',
    },
  })
  .get('/bioentity/gene/:id/cases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_gene_case_associationsParams,
    query: BioentityModel.get_gene_case_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns cases associated with a gene',
      operationId: 'get_gene_case_associations',
    },
  })
  .get('/bioentity/gene/:id/diseases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_gene_disease_associationsParams,
    query: BioentityModel.get_gene_disease_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns diseases associated with gene',
      operationId: 'get_gene_disease_associations',
    },
  })
  .get('/bioentity/gene/:id/expression/anatomy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_gene_expression_associationsParams,
    query: BioentityModel.get_gene_expression_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns expression events for a gene',
      operationId: 'get_gene_expression_associations',
    },
  })
  .get('/bioentity/gene/:id/function', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_gene_function_associationsParams,
    query: BioentityModel.get_gene_function_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns function associations for a gene',
      description:
        'IMPLEMENTATION DETAILS\n----------------------\n\nNote: currently this is implemented as a query to the GO/AmiGO solr instance.\nThis directly supports IDs such as:\n\n - ZFIN e.g. ZFIN:ZDB-GENE-050417-357\n\nNote that the AmiGO GOlr natively stores MGI annotations to MGI:MGI:nn. However,\nthe standard for biolink is MGI:nnnn, so you should use this (will be transparently\nmapped to legacy ID)\n\nAdditionally, for some species such as Human, GO has the annotation attached to the UniProt ID.\nAgain, this should be transparently handled; e.g. you can use NCBIGene:6469, and this will be\nmapped behind the scenes for querying.',
      operationId: 'get_gene_function_associations',
    },
  })
  .get('/bioentity/gene/:id/genotypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_gene_genotype_associationsParams,
    query: BioentityModel.get_gene_genotype_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns genotypes associated with a gene',
      operationId: 'get_gene_genotype_associations',
    },
  })
  .get('/bioentity/gene/:id/homologs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_gene_homolog_associationsParams,
    query: BioentityModel.get_gene_homolog_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns homologs for a gene',
      operationId: 'get_gene_homolog_associations',
    },
  })
  .get('/bioentity/gene/:id/interactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_gene_interactionsParams,
    query: BioentityModel.get_gene_interactionsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns interactions for a gene',
      operationId: 'get_gene_interactions',
    },
  })
  .get('/bioentity/gene/:id/models', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_gene_model_associationsParams,
    query: BioentityModel.get_gene_model_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns models associated with a gene',
      operationId: 'get_gene_model_associations',
    },
  })
  .get('/bioentity/gene/:id/ortholog/diseases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_gene_ortholog_disease_associationsParams,
    query: BioentityModel.get_gene_ortholog_disease_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Return diseases associated with orthologs of a gene',
      operationId: 'get_gene_ortholog_disease_associations',
    },
  })
  .get('/bioentity/gene/:id/ortholog/phenotypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_gene_ortholog_phenotype_associationsParams,
    query: BioentityModel.get_gene_ortholog_phenotype_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Return phenotypes associated with orthologs for a gene',
      operationId: 'get_gene_ortholog_phenotype_associations',
    },
  })
  .get('/bioentity/gene/:id/pathways', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_gene_pathway_associationsParams,
    query: BioentityModel.get_gene_pathway_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns pathways associated with gene',
      operationId: 'get_gene_pathway_associations',
    },
  })
  .get('/bioentity/gene/:id/phenotypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_gene_phenotype_associationsParams,
    query: BioentityModel.get_gene_phenotype_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns phenotypes associated with gene',
      operationId: 'get_gene_phenotype_associations',
    },
  })
  .get('/bioentity/gene/:id/publications', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_gene_publication_associationsParams,
    query: BioentityModel.get_gene_publication_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns publications associated with a gene',
      operationId: 'get_gene_publication_associations',
    },
  })
  .get('/bioentity/gene/:id/variants', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_gene_variant_associationsParams,
    query: BioentityModel.get_gene_variant_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns variants associated with a gene',
      operationId: 'get_gene_variant_associations',
    },
  })
  .get('/bioentity/genotype/:id/cases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_genotype_case_associationsParams,
    query: BioentityModel.get_genotype_case_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns cases associated with a genotype',
      operationId: 'get_genotype_case_associations',
    },
  })
  .get('/bioentity/genotype/:id/diseases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_genotype_disease_associationsParams,
    query: BioentityModel.get_genotype_disease_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns diseases associated with a genotype',
      operationId: 'get_genotype_disease_associations',
    },
  })
  .get('/bioentity/genotype/:id/genes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_genotype_gene_associationsParams,
    query: BioentityModel.get_genotype_gene_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns genes associated with a genotype',
      operationId: 'get_genotype_gene_associations',
    },
  })
  .get('/bioentity/genotype/:id/genotypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_genotype_genotype_associationsParams,
    query: BioentityModel.get_genotype_genotype_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns genotypes-genotype associations',
      description: 'Genotypes may be related to one another according to the GENO model',
      operationId: 'get_genotype_genotype_associations',
    },
  })
  .get('/bioentity/genotype/:id/models', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_genotype_model_associationsParams,
    query: BioentityModel.get_genotype_model_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns models associated with a genotype',
      operationId: 'get_genotype_model_associations',
    },
  })
  .get('/bioentity/genotype/:id/phenotypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_genotype_phenotype_associationsParams,
    query: BioentityModel.get_genotype_phenotype_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns phenotypes associated with a genotype',
      operationId: 'get_genotype_phenotype_associations',
    },
  })
  .get('/bioentity/genotype/:id/publications', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_genotype_publication_associationsParams,
    query: BioentityModel.get_genotype_publication_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns publications associated with a genotype',
      operationId: 'get_genotype_publication_associations',
    },
  })
  .get('/bioentity/genotype/:id/variants', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_genotype_variant_associationsParams,
    query: BioentityModel.get_genotype_variant_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns genotypes-variant associations',
      operationId: 'get_genotype_variant_associations',
    },
  })
  .get('/bioentity/goterm/:id/genes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_goterm_gene_associationsParams,
    query: BioentityModel.get_goterm_gene_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns associations to GO terms for a gene',
      operationId: 'get_goterm_gene_associations',
    },
  })
  .get('/bioentity/model/:id/cases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_model_case_associationsParams,
    query: BioentityModel.get_model_case_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns cases associated with a model',
      operationId: 'get_model_case_associations',
    },
  })
  .get('/bioentity/model/:id/diseases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_model_disease_associationsParams,
    query: BioentityModel.get_model_disease_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns diseases associated with a model',
      operationId: 'get_model_disease_associations',
    },
  })
  .get('/bioentity/model/:id/genes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_model_gene_associationsParams,
    query: BioentityModel.get_model_gene_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns genes associated with a model',
      operationId: 'get_model_gene_associations',
    },
  })
  .get('/bioentity/model/:id/genotypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_model_genotype_associationsParams,
    query: BioentityModel.get_model_genotype_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns genotypes associated with a model',
      operationId: 'get_model_genotype_associations',
    },
  })
  .get('/bioentity/model/:id/phenotypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_model_phenotype_associationsParams,
    query: BioentityModel.get_model_phenotype_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns phenotypes associated with a model',
      operationId: 'get_model_phenotype_associations',
    },
  })
  .get('/bioentity/model/:id/publications', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_model_publication_associationsParams,
    query: BioentityModel.get_model_publication_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns publications associated with a model',
      operationId: 'get_model_publication_associations',
    },
  })
  .get('/bioentity/model/:id/variants', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_model_variant_associationsParams,
    query: BioentityModel.get_model_variant_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns variants associated with a model',
      operationId: 'get_model_variant_associations',
    },
  })
  .get('/bioentity/pathway/:id/diseases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_pathway_disease_associationsParams,
    query: BioentityModel.get_pathway_disease_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns diseases associated with a pathway',
      operationId: 'get_pathway_disease_associations',
    },
  })
  .get('/bioentity/pathway/:id/genes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_pathway_gene_associationsParams,
    query: BioentityModel.get_pathway_gene_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns genes associated with a pathway',
      operationId: 'get_pathway_gene_associations',
    },
  })
  .get('/bioentity/pathway/:id/phenotypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_pathway_phenotype_associationsParams,
    query: BioentityModel.get_pathway_phenotype_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns phenotypes associated with a pathway',
      operationId: 'get_pathway_phenotype_associations',
    },
  })
  .get('/bioentity/phenotype/:id/anatomy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_phenotype_anatomy_associationsParams,
    query: BioentityModel.get_phenotype_anatomy_associationsQuery,
    response: { 200: BioentityModel.get_phenotype_anatomy_associationsResponse200 },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns anatomical entities associated with a phenotype',
      description: 'Example IDs:\n\n * MP:0008521 abnormal Bowman membrane',
      operationId: 'get_phenotype_anatomy_associations',
    },
  })
  .get('/bioentity/phenotype/:id/cases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_phenotype_case_associationsParams,
    query: BioentityModel.get_phenotype_case_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns cases associated with a phenotype',
      operationId: 'get_phenotype_case_associations',
    },
  })
  .get('/bioentity/phenotype/:id/diseases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_phenotype_disease_associationsParams,
    query: BioentityModel.get_phenotype_disease_associationsQuery,
    response: { 200: 'D2PAssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns diseases associated with a phenotype',
      operationId: 'get_phenotype_disease_associations',
    },
  })
  .get('/bioentity/phenotype/:id/gene/:taxid/ids', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_phenotype_gene_by_taxon_associationsParams,
    query: BioentityModel.get_phenotype_gene_by_taxon_associationsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['bioentity'],
      summary:
        'Returns gene IDs for all genes associated with a given phenotype, filtered by taxon',
      description: 'For example, MP:0001569 + NCBITaxon:10090 (mouse)',
      operationId: 'get_phenotype_gene_by_taxon_associations',
    },
  })
  .get('/bioentity/phenotype/:id/genes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_phenotype_gene_associationsParams,
    query: BioentityModel.get_phenotype_gene_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns genes associated with a phenotype',
      operationId: 'get_phenotype_gene_associations',
    },
  })
  .get('/bioentity/phenotype/:id/genotypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_phenotype_genotype_associationsParams,
    query: BioentityModel.get_phenotype_genotype_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns genotypes associated with a phenotype',
      operationId: 'get_phenotype_genotype_associations',
    },
  })
  .get('/bioentity/phenotype/:id/pathways', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_phenotype_pathway_associationsParams,
    query: BioentityModel.get_phenotype_pathway_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns pathways associated with a phenotype',
      operationId: 'get_phenotype_pathway_associations',
    },
  })
  .get('/bioentity/phenotype/:id/publications', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_phenotype_publication_associationsParams,
    query: BioentityModel.get_phenotype_publication_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns publications associated with a phenotype',
      operationId: 'get_phenotype_publication_associations',
    },
  })
  .get('/bioentity/phenotype/:id/variants', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_phenotype_variant_associationsParams,
    query: BioentityModel.get_phenotype_variant_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns variants associated with a phenotype',
      operationId: 'get_phenotype_variant_associations',
    },
  })
  .get('/bioentity/publication/:id/diseases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_publication_disease_associationsParams,
    query: BioentityModel.get_publication_disease_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns diseases associated with a publication',
      operationId: 'get_publication_disease_associations',
    },
  })
  .get('/bioentity/publication/:id/genes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_publication_gene_associationsParams,
    query: BioentityModel.get_publication_gene_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns genes associated with a publication',
      operationId: 'get_publication_gene_associations',
    },
  })
  .get('/bioentity/publication/:id/genotypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_publication_genotype_associationsParams,
    query: BioentityModel.get_publication_genotype_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns genotypes associated with a publication',
      operationId: 'get_publication_genotype_associations',
    },
  })
  .get('/bioentity/publication/:id/models', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_publication_model_associationsParams,
    query: BioentityModel.get_publication_model_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns models associated with a publication',
      operationId: 'get_publication_model_associations',
    },
  })
  .get('/bioentity/publication/:id/phenotypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_publication_phenotype_associationsParams,
    query: BioentityModel.get_publication_phenotype_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns phenotypes associated with a publication',
      operationId: 'get_publication_phenotype_associations',
    },
  })
  .get('/bioentity/publication/:id/variants', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_publication_variant_associationsParams,
    query: BioentityModel.get_publication_variant_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns variants associated with a publication',
      operationId: 'get_publication_variant_associations',
    },
  })
  .get('/bioentity/substance/:id/participant_in', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_substance_participant_in_associationsParams,
    query: BioentityModel.get_substance_participant_in_associationsQuery,
    response: { 200: BioentityModel.get_substance_participant_in_associationsResponse200 },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns associations between an activity and process and the specified substance',
      description:
        'Examples relationships:\n\n * substance is a metabolite of a process\n * substance is synthesized by a process\n * substance is modified by an activity\n * substance elicits a response program/pathway\n * substance is transported by activity or pathway\n\nFor example, CHEBI:40036 (amitrole)',
      operationId: 'get_substance_participant_in_associations',
    },
  })
  .get('/bioentity/substance/:id/roles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_substance_role_associationsParams,
    query: BioentityModel.get_substance_role_associationsQuery,
    response: { 200: BioentityModel.get_substance_role_associationsResponse200 },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns associations between given drug and roles',
      description:
        'Roles may be human-oriented (e.g. pesticide) or molecular (e.g. enzyme inhibitor)',
      operationId: 'get_substance_role_associations',
    },
  })
  .get('/bioentity/substance/:id/treats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_substance_treats_associationsParams,
    query: BioentityModel.get_substance_treats_associationsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns substances associated with a disease',
      description: 'e.g. drugs or small molecules used to treat',
      operationId: 'get_substance_treats_associations',
    },
  })
  .get('/bioentity/variant/:id/cases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_variant_case_associationsParams,
    query: BioentityModel.get_variant_case_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns cases associated with a variant',
      operationId: 'get_variant_case_associations',
    },
  })
  .get('/bioentity/variant/:id/diseases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_variant_disease_associationsParams,
    query: BioentityModel.get_variant_disease_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns diseases associated with a variant',
      operationId: 'get_variant_disease_associations',
    },
  })
  .get('/bioentity/variant/:id/genes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_variant_gene_associationsParams,
    query: BioentityModel.get_variant_gene_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns genes associated with a variant',
      operationId: 'get_variant_gene_associations',
    },
  })
  .get('/bioentity/variant/:id/genotypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_variant_genotype_associationsParams,
    query: BioentityModel.get_variant_genotype_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns genotypes associated with a variant',
      operationId: 'get_variant_genotype_associations',
    },
  })
  .get('/bioentity/variant/:id/models', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_variant_model_associationsParams,
    query: BioentityModel.get_variant_model_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns models associated with a variant',
      operationId: 'get_variant_model_associations',
    },
  })
  .get('/bioentity/variant/:id/phenotypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_variant_phenotype_associationsParams,
    query: BioentityModel.get_variant_phenotype_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns phenotypes associated with a variant',
      operationId: 'get_variant_phenotype_associations',
    },
  })
  .get('/bioentity/variant/:id/publications', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_variant_publication_associationsParams,
    query: BioentityModel.get_variant_publication_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns publications associated with a variant',
      operationId: 'get_variant_publication_associations',
    },
  })
  .get('/bioentity/:type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_generic_objectParams,
    query: BioentityModel.get_generic_objectQuery,
    response: { 200: 'BioObject' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns basic info on object of any type',
      operationId: 'get_generic_object',
    },
  })
  .get('/bioentity/:type/associations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_generic_associationsParams,
    query: BioentityModel.get_generic_associationsQuery,
    response: { 200: 'AssociationResults' },
    detail: {
      tags: ['bioentity'],
      summary: 'Returns associations for an entity regardless of the type',
      operationId: 'get_generic_associations',
    },
  })
  .get('/bioentity/:type/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BioentityModel.get_generic_object_by_typeParams,
    query: BioentityModel.get_generic_object_by_typeQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['bioentity'],
      summary: 'Return basic info on an object for a given type',
      operationId: 'get_generic_object_by_type',
    },
  })
