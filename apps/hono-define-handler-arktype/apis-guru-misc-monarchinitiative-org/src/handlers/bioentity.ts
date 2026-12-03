import { Hono } from 'hono'
import {
  getBioentityAnatomyIdGenesHandler,
  getBioentityAnatomyIdGenesTaxidHandler,
  getBioentityCaseIdDiseasesHandler,
  getBioentityCaseIdGenotypesHandler,
  getBioentityCaseIdModelsHandler,
  getBioentityCaseIdPhenotypesHandler,
  getBioentityCaseIdVariantsHandler,
  getBioentityDiseaseIdCasesHandler,
  getBioentityDiseaseIdGenesHandler,
  getBioentityDiseaseIdGenotypesHandler,
  getBioentityDiseaseIdModelsHandler,
  getBioentityDiseaseIdModelsTaxonHandler,
  getBioentityDiseaseIdPathwaysHandler,
  getBioentityDiseaseIdPhenotypesHandler,
  getBioentityDiseaseIdPublicationsHandler,
  getBioentityDiseaseIdTreatmentHandler,
  getBioentityDiseaseIdVariantsHandler,
  getBioentityFunctionIdHandler,
  getBioentityFunctionIdGenesHandler,
  getBioentityFunctionIdPublicationsHandler,
  getBioentityFunctionIdTaxonsHandler,
  getBioentityGeneIdAnatomyHandler,
  getBioentityGeneIdCasesHandler,
  getBioentityGeneIdDiseasesHandler,
  getBioentityGeneIdExpressionAnatomyHandler,
  getBioentityGeneIdFunctionHandler,
  getBioentityGeneIdGenotypesHandler,
  getBioentityGeneIdHomologsHandler,
  getBioentityGeneIdInteractionsHandler,
  getBioentityGeneIdModelsHandler,
  getBioentityGeneIdOrthologDiseasesHandler,
  getBioentityGeneIdOrthologPhenotypesHandler,
  getBioentityGeneIdPathwaysHandler,
  getBioentityGeneIdPhenotypesHandler,
  getBioentityGeneIdPublicationsHandler,
  getBioentityGeneIdVariantsHandler,
  getBioentityGenotypeIdCasesHandler,
  getBioentityGenotypeIdDiseasesHandler,
  getBioentityGenotypeIdGenesHandler,
  getBioentityGenotypeIdGenotypesHandler,
  getBioentityGenotypeIdModelsHandler,
  getBioentityGenotypeIdPhenotypesHandler,
  getBioentityGenotypeIdPublicationsHandler,
  getBioentityGenotypeIdVariantsHandler,
  getBioentityGotermIdGenesHandler,
  getBioentityModelIdCasesHandler,
  getBioentityModelIdDiseasesHandler,
  getBioentityModelIdGenesHandler,
  getBioentityModelIdGenotypesHandler,
  getBioentityModelIdPhenotypesHandler,
  getBioentityModelIdPublicationsHandler,
  getBioentityModelIdVariantsHandler,
  getBioentityPathwayIdDiseasesHandler,
  getBioentityPathwayIdGenesHandler,
  getBioentityPathwayIdPhenotypesHandler,
  getBioentityPhenotypeIdAnatomyHandler,
  getBioentityPhenotypeIdCasesHandler,
  getBioentityPhenotypeIdDiseasesHandler,
  getBioentityPhenotypeIdGeneTaxidIdsHandler,
  getBioentityPhenotypeIdGenesHandler,
  getBioentityPhenotypeIdGenotypesHandler,
  getBioentityPhenotypeIdPathwaysHandler,
  getBioentityPhenotypeIdPublicationsHandler,
  getBioentityPhenotypeIdVariantsHandler,
  getBioentityPublicationIdDiseasesHandler,
  getBioentityPublicationIdGenesHandler,
  getBioentityPublicationIdGenotypesHandler,
  getBioentityPublicationIdModelsHandler,
  getBioentityPublicationIdPhenotypesHandler,
  getBioentityPublicationIdVariantsHandler,
  getBioentitySubstanceIdParticipantInHandler,
  getBioentitySubstanceIdRolesHandler,
  getBioentitySubstanceIdTreatsHandler,
  getBioentityVariantIdCasesHandler,
  getBioentityVariantIdDiseasesHandler,
  getBioentityVariantIdGenesHandler,
  getBioentityVariantIdGenotypesHandler,
  getBioentityVariantIdModelsHandler,
  getBioentityVariantIdPhenotypesHandler,
  getBioentityVariantIdPublicationsHandler,
  getBioentityIdHandler,
  getBioentityIdAssociationsHandler,
  getBioentityTypeIdHandler,
} from '../routes'

export const bioentityHandler = new Hono()
  .get(
    '/bioentity/anatomy/:id/genes',
    getBioentityAnatomyIdGenesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/anatomy/:id/genes/:taxid',
    getBioentityAnatomyIdGenesTaxidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/case/:id/diseases',
    getBioentityCaseIdDiseasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/case/:id/genotypes',
    getBioentityCaseIdGenotypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/case/:id/models',
    getBioentityCaseIdModelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/case/:id/phenotypes',
    getBioentityCaseIdPhenotypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/case/:id/variants',
    getBioentityCaseIdVariantsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/disease/:id/cases',
    getBioentityDiseaseIdCasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/disease/:id/genes',
    getBioentityDiseaseIdGenesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/disease/:id/genotypes',
    getBioentityDiseaseIdGenotypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/disease/:id/models',
    getBioentityDiseaseIdModelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/disease/:id/models/:taxon',
    getBioentityDiseaseIdModelsTaxonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/disease/:id/pathways',
    getBioentityDiseaseIdPathwaysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/disease/:id/phenotypes',
    getBioentityDiseaseIdPhenotypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/disease/:id/publications',
    getBioentityDiseaseIdPublicationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/disease/:id/treatment',
    getBioentityDiseaseIdTreatmentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/disease/:id/variants',
    getBioentityDiseaseIdVariantsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/function/:id',
    getBioentityFunctionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/function/:id/genes',
    getBioentityFunctionIdGenesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/function/:id/publications',
    getBioentityFunctionIdPublicationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/function/:id/taxons',
    getBioentityFunctionIdTaxonsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/gene/:id/anatomy',
    getBioentityGeneIdAnatomyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/gene/:id/cases',
    getBioentityGeneIdCasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/gene/:id/diseases',
    getBioentityGeneIdDiseasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/gene/:id/expression/anatomy',
    getBioentityGeneIdExpressionAnatomyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/gene/:id/function',
    getBioentityGeneIdFunctionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/gene/:id/genotypes',
    getBioentityGeneIdGenotypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/gene/:id/homologs',
    getBioentityGeneIdHomologsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/gene/:id/interactions',
    getBioentityGeneIdInteractionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/gene/:id/models',
    getBioentityGeneIdModelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/gene/:id/ortholog/diseases',
    getBioentityGeneIdOrthologDiseasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/gene/:id/ortholog/phenotypes',
    getBioentityGeneIdOrthologPhenotypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/gene/:id/pathways',
    getBioentityGeneIdPathwaysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/gene/:id/phenotypes',
    getBioentityGeneIdPhenotypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/gene/:id/publications',
    getBioentityGeneIdPublicationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/gene/:id/variants',
    getBioentityGeneIdVariantsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/genotype/:id/cases',
    getBioentityGenotypeIdCasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/genotype/:id/diseases',
    getBioentityGenotypeIdDiseasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/genotype/:id/genes',
    getBioentityGenotypeIdGenesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/genotype/:id/genotypes',
    getBioentityGenotypeIdGenotypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/genotype/:id/models',
    getBioentityGenotypeIdModelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/genotype/:id/phenotypes',
    getBioentityGenotypeIdPhenotypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/genotype/:id/publications',
    getBioentityGenotypeIdPublicationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/genotype/:id/variants',
    getBioentityGenotypeIdVariantsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/goterm/:id/genes',
    getBioentityGotermIdGenesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/model/:id/cases',
    getBioentityModelIdCasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/model/:id/diseases',
    getBioentityModelIdDiseasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/model/:id/genes',
    getBioentityModelIdGenesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/model/:id/genotypes',
    getBioentityModelIdGenotypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/model/:id/phenotypes',
    getBioentityModelIdPhenotypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/model/:id/publications',
    getBioentityModelIdPublicationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/model/:id/variants',
    getBioentityModelIdVariantsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/pathway/:id/diseases',
    getBioentityPathwayIdDiseasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/pathway/:id/genes',
    getBioentityPathwayIdGenesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/pathway/:id/phenotypes',
    getBioentityPathwayIdPhenotypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/phenotype/:id/anatomy',
    getBioentityPhenotypeIdAnatomyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/phenotype/:id/cases',
    getBioentityPhenotypeIdCasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/phenotype/:id/diseases',
    getBioentityPhenotypeIdDiseasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/phenotype/:id/gene/:taxid/ids',
    getBioentityPhenotypeIdGeneTaxidIdsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/phenotype/:id/genes',
    getBioentityPhenotypeIdGenesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/phenotype/:id/genotypes',
    getBioentityPhenotypeIdGenotypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/phenotype/:id/pathways',
    getBioentityPhenotypeIdPathwaysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/phenotype/:id/publications',
    getBioentityPhenotypeIdPublicationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/phenotype/:id/variants',
    getBioentityPhenotypeIdVariantsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/publication/:id/diseases',
    getBioentityPublicationIdDiseasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/publication/:id/genes',
    getBioentityPublicationIdGenesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/publication/:id/genotypes',
    getBioentityPublicationIdGenotypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/publication/:id/models',
    getBioentityPublicationIdModelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/publication/:id/phenotypes',
    getBioentityPublicationIdPhenotypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/publication/:id/variants',
    getBioentityPublicationIdVariantsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/substance/:id/participant_in',
    getBioentitySubstanceIdParticipantInHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/substance/:id/roles',
    getBioentitySubstanceIdRolesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/substance/:id/treats',
    getBioentitySubstanceIdTreatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/variant/:id/cases',
    getBioentityVariantIdCasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/variant/:id/diseases',
    getBioentityVariantIdDiseasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/variant/:id/genes',
    getBioentityVariantIdGenesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/variant/:id/genotypes',
    getBioentityVariantIdGenotypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/variant/:id/models',
    getBioentityVariantIdModelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/variant/:id/phenotypes',
    getBioentityVariantIdPhenotypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/variant/:id/publications',
    getBioentityVariantIdPublicationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/:id',
    getBioentityIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/:id/associations',
    getBioentityIdAssociationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentity/:type/:id',
    getBioentityTypeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
