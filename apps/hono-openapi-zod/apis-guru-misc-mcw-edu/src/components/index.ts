import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AnnotatedGeneRequestSchema = z
  .object({
    accId: z.string().exactOptional(),
    evidenceCodes: z.array(z.string()).exactOptional(),
    speciesTypeKeys: z.array(z.int32()).exactOptional(),
  })
  .meta({ ref: 'AnnotatedGeneRequest' })

export type AnnotatedGeneRequest = z.infer<typeof AnnotatedGeneRequestSchema>

export const AnnotationSchema = z
  .object({
    annotatedObjectRgdId: z.int32().exactOptional(),
    annotationExtension: z.string().exactOptional(),
    aspect: z.string().exactOptional(),
    createdBy: z.int32().exactOptional(),
    createdDate: z.iso.datetime({ offset: true }).exactOptional(),
    dataSrc: z.string().exactOptional(),
    evidence: z.string().exactOptional(),
    geneProductFormId: z.string().exactOptional(),
    key: z.int32().exactOptional(),
    lastModifiedBy: z.int32().exactOptional(),
    lastModifiedDate: z.iso.datetime({ offset: true }).exactOptional(),
    notes: z.string().exactOptional(),
    objectName: z.string().exactOptional(),
    objectSymbol: z.string().exactOptional(),
    originalCreatedDate: z.iso.datetime({ offset: true }).exactOptional(),
    qualifier: z.string().exactOptional(),
    refRgdId: z.int32().exactOptional(),
    relativeTo: z.string().exactOptional(),
    rgdObjectKey: z.int32().exactOptional(),
    speciesTypeKey: z.int32().exactOptional(),
    term: z.string().exactOptional(),
    termAcc: z.string().exactOptional(),
    withInfo: z.string().exactOptional(),
    xrefSource: z.string().exactOptional(),
  })
  .meta({ ref: 'Annotation' })

export type Annotation = z.infer<typeof AnnotationSchema>

export const AnnotationRequestSchema = z
  .object({
    evidenceCodes: z.array(z.string()).exactOptional(),
    ids: z.array(z.string()).exactOptional(),
    speciesTypeKeys: z.array(z.int32()).exactOptional(),
    termAcc: z.string().exactOptional(),
  })
  .meta({ ref: 'AnnotationRequest' })

export type AnnotationRequest = z.infer<typeof AnnotationRequestSchema>

export const ChromosomeSchema = z
  .object({
    chromosome: z.string().exactOptional(),
    contigCount: z.int32().exactOptional(),
    gapCount: z.int32().exactOptional(),
    gapLength: z.int32().exactOptional(),
    genbankId: z.string().exactOptional(),
    mapKey: z.int32().exactOptional(),
    ordinalNumber: z.int32().exactOptional(),
    refseqId: z.string().exactOptional(),
    seqLength: z.int32().exactOptional(),
  })
  .meta({ ref: 'Chromosome' })

export type Chromosome = z.infer<typeof ChromosomeSchema>

export const EnrichmentGeneRequestSchema = z
  .object({
    accId: z.string().exactOptional(),
    geneSymbols: z.array(z.string()).exactOptional(),
    species: z.string().exactOptional(),
  })
  .meta({ ref: 'EnrichmentGeneRequest' })

export type EnrichmentGeneRequest = z.infer<typeof EnrichmentGeneRequestSchema>

export const EnrichmentRequestSchema = z
  .object({
    aspect: z.string().exactOptional(),
    genes: z.array(z.string()).exactOptional(),
    species: z.string().exactOptional(),
  })
  .meta({ ref: 'EnrichmentRequest' })

export type EnrichmentRequest = z.infer<typeof EnrichmentRequestSchema>

export const GeneSchema = z
  .object({
    agrDescription: z.string().exactOptional(),
    description: z.string().exactOptional(),
    ensemblFullName: z.string().exactOptional(),
    ensemblGeneSymbol: z.string().exactOptional(),
    ensemblGeneType: z.string().exactOptional(),
    geneSource: z.string().exactOptional(),
    key: z.int32().exactOptional(),
    mergedDescription: z.string().exactOptional(),
    name: z.string().exactOptional(),
    ncbiAnnotStatus: z.string().exactOptional(),
    nomenReviewDate: z.iso.datetime({ offset: true }).exactOptional(),
    nomenSource: z.string().exactOptional(),
    notes: z.string().exactOptional(),
    refSeqStatus: z.string().exactOptional(),
    rgdId: z.int32().exactOptional(),
    soAccId: z.string().exactOptional(),
    speciesTypeKey: z.int32().exactOptional(),
    symbol: z.string().exactOptional(),
    type: z.string().exactOptional(),
    variant: z.boolean().exactOptional(),
  })
  .meta({ ref: 'Gene' })

export type Gene = z.infer<typeof GeneSchema>

export const MapSchema = z
  .object({
    dbsnpVersion: z.string().exactOptional(),
    description: z.string().exactOptional(),
    key: z.int32().exactOptional(),
    methodKey: z.int32().exactOptional(),
    name: z.string().exactOptional(),
    notes: z.string().exactOptional(),
    primaryRefAssembly: z.boolean().exactOptional(),
    rank: z.int32().exactOptional(),
    refSeqAssemblyAcc: z.string().exactOptional(),
    refSeqAssemblyName: z.string().exactOptional(),
    rgdId: z.int32().exactOptional(),
    source: z.string().exactOptional(),
    speciesTypeKey: z.int32().exactOptional(),
    ucscAssemblyId: z.string().exactOptional(),
    unit: z.string().exactOptional(),
    version: z.string().exactOptional(),
  })
  .meta({ ref: 'Map' })

export type Map = z.infer<typeof MapSchema>

export const MapPairSchema = z
  .object({ keyValue: z.string().exactOptional(), stringValue: z.string().exactOptional() })
  .meta({ ref: 'MapPair' })

export type MapPair = z.infer<typeof MapPairSchema>

export const MappedGeneSchema = z
  .object({
    chromosome: z.string().exactOptional(),
    gene: GeneSchema.exactOptional(),
    mapKey: z.int32().exactOptional(),
    start: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    stop: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    strand: z.string().exactOptional(),
  })
  .meta({ ref: 'MappedGene' })

export type MappedGene = z.infer<typeof MappedGeneSchema>

export const MappedGenePositionSchema = z
  .object({
    chromosome: z.string().exactOptional(),
    mapKey: z.int32().exactOptional(),
    rgdId: z.int32().exactOptional(),
    start: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    stop: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    strand: z.string().exactOptional(),
    symbol: z.string().exactOptional(),
  })
  .meta({ ref: 'MappedGenePosition' })

export type MappedGenePosition = z.infer<typeof MappedGenePositionSchema>

export const QTLSchema = z
  .object({
    chromosome: z.string().exactOptional(),
    flank1RgdId: z.int32().exactOptional(),
    flank2RgdId: z.int32().exactOptional(),
    inheritanceType: z.string().exactOptional(),
    key: z.int32().exactOptional(),
    linkageImage: z.string().exactOptional(),
    lod: z.number().exactOptional(),
    lodImage: z.string().exactOptional(),
    mostSignificantCmoTerm: z.string().exactOptional(),
    name: z.string().exactOptional(),
    notes: z.string().exactOptional(),
    peakOffset: z.int32().exactOptional(),
    peakRgdId: z.int32().exactOptional(),
    pvalue: z.number().exactOptional(),
    rgdId: z.int32().exactOptional(),
    sourceUrl: z.string().exactOptional(),
    speciesTypeKey: z.int32().exactOptional(),
    symbol: z.string().exactOptional(),
    variance: z.number().exactOptional(),
  })
  .meta({ ref: 'QTL' })

export type QTL = z.infer<typeof QTLSchema>

export const MappedQTLSchema = z
  .object({
    chromosome: z.string().exactOptional(),
    mapKey: z.int32().exactOptional(),
    qtl: QTLSchema.exactOptional(),
    start: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    stop: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    strand: z.string().exactOptional(),
  })
  .meta({ ref: 'MappedQTL' })

export type MappedQTL = z.infer<typeof MappedQTLSchema>

export const SSLPSchema = z
  .object({
    expectedSize: z.int32().exactOptional(),
    forwardSeq: z.string().exactOptional(),
    key: z.int32().exactOptional(),
    name: z.string().exactOptional(),
    notes: z.string().exactOptional(),
    reverseSeq: z.string().exactOptional(),
    rgdId: z.int32().exactOptional(),
    speciesTypeKey: z.int32().exactOptional(),
    sslpType: z.string().exactOptional(),
    templateSeq: z.string().exactOptional(),
  })
  .meta({ ref: 'SSLP' })

export type SSLP = z.infer<typeof SSLPSchema>

export const MappedSSLPSchema = z
  .object({
    chromosome: z.string().exactOptional(),
    mapKey: z.int32().exactOptional(),
    sslp: SSLPSchema.exactOptional(),
    start: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    stop: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    strand: z.string().exactOptional(),
  })
  .meta({ ref: 'MappedSSLP' })

export type MappedSSLP = z.infer<typeof MappedSSLPSchema>

export const OrthologRequestSchema = z
  .object({
    rgdIds: z.array(z.int32()).exactOptional(),
    speciesTypeKeys: z.array(z.int32()).exactOptional(),
  })
  .meta({ ref: 'OrthologRequest' })

export type OrthologRequest = z.infer<typeof OrthologRequestSchema>

export const PathwayObjectSchema = z
  .object({
    accId: z.string().exactOptional(),
    id: z.string().exactOptional(),
    objDesc: z.string().exactOptional(),
    objName: z.string().exactOptional(),
    typeId: z.int32().exactOptional(),
    typeName: z.string().exactOptional(),
    url: z.string().exactOptional(),
    xdb_key: z.int32().exactOptional(),
  })
  .meta({ ref: 'PathwayObject' })

export type PathwayObject = z.infer<typeof PathwayObjectSchema>

export const ReferenceSchema = z
  .object({
    citation: z.string().exactOptional(),
    doi: z.string().exactOptional(),
    editors: z.string().exactOptional(),
    issue: z.string().exactOptional(),
    key: z.int32().exactOptional(),
    notes: z.string().exactOptional(),
    pages: z.string().exactOptional(),
    pubDate: z.iso.datetime({ offset: true }).exactOptional(),
    pubStatus: z.string().exactOptional(),
    publication: z.string().exactOptional(),
    publisher: z.string().exactOptional(),
    publisherCity: z.string().exactOptional(),
    refAbstract: z.string().exactOptional(),
    referenceType: z.string().exactOptional(),
    rgdId: z.int32().exactOptional(),
    speciesTypeKey: z.int32().exactOptional(),
    title: z.string().exactOptional(),
    urlWebReference: z.string().exactOptional(),
    volume: z.string().exactOptional(),
  })
  .meta({ ref: 'Reference' })

export type Reference = z.infer<typeof ReferenceSchema>

export const PathwaySchema = z
  .object({
    description: z.string().exactOptional(),
    hasAlteredPath: z.string().exactOptional(),
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    objectList: z.array(PathwayObjectSchema).exactOptional(),
    pathwayCategories: z.array(z.string()).exactOptional(),
    referenceList: z.array(ReferenceSchema).exactOptional(),
  })
  .meta({ ref: 'Pathway' })

export type Pathway = z.infer<typeof PathwaySchema>

export const RGDIDListRequestSchema = z
  .object({ rgdIds: z.array(z.int32()).exactOptional() })
  .meta({ ref: 'RGDIDListRequest' })

export type RGDIDListRequest = z.infer<typeof RGDIDListRequestSchema>

export const StatusSchema = z
  .object({
    cryopreservedEmbryo: z.boolean().exactOptional(),
    cryopreservedSperm: z.boolean().exactOptional(),
    cryorecovery: z.boolean().exactOptional(),
    key: z.int32().exactOptional(),
    liveAnimals: z.boolean().exactOptional(),
    statusDate: z.iso.datetime({ offset: true }).exactOptional(),
    strainRgdId: z.int32().exactOptional(),
  })
  .meta({ ref: 'Status' })

export type Status = z.infer<typeof StatusSchema>

export const StrainSchema = z
  .object({
    backgroundStrainRgdId: z.int32().exactOptional(),
    chrAltered: z.string().exactOptional(),
    color: z.string().exactOptional(),
    geneticStatus: z.string().exactOptional(),
    genetics: z.string().exactOptional(),
    imageUrl: z.string().exactOptional(),
    inbredGen: z.string().exactOptional(),
    key: z.int32().exactOptional(),
    lastStatus: z.string().exactOptional(),
    lastStatusObject: StatusSchema.exactOptional(),
    modificationMethod: z.string().exactOptional(),
    name: z.string().exactOptional(),
    notes: z.string().exactOptional(),
    origin: z.string().exactOptional(),
    researchUse: z.string().exactOptional(),
    rgdId: z.int32().exactOptional(),
    source: z.string().exactOptional(),
    speciesTypeKey: z.int32().exactOptional(),
    statusLog: z.array(StatusSchema).exactOptional(),
    strain: z.string().exactOptional(),
    strainTypeName: z.string().exactOptional(),
    substrain: z.string().exactOptional(),
    symbol: z.string().exactOptional(),
  })
  .meta({ ref: 'Strain' })

export type Strain = z.infer<typeof StrainSchema>

export const TermXRefSchema = z
  .object({
    key: z.int32().exactOptional(),
    termAcc: z.string().exactOptional(),
    xrefDescription: z.string().exactOptional(),
    xrefValue: z.string().exactOptional(),
  })
  .meta({ ref: 'TermXRef' })

export type TermXRef = z.infer<typeof TermXRefSchema>

export const TermSchema = z
  .object({
    accId: z.string().exactOptional(),
    comment: z.string().exactOptional(),
    createdBy: z.string().exactOptional(),
    creationDate: z.iso.datetime({ offset: true }).exactOptional(),
    definition: z.string().exactOptional(),
    modificationDate: z.iso.datetime({ offset: true }).exactOptional(),
    obsolete: z.int32().exactOptional(),
    ontologyId: z.string().exactOptional(),
    term: z.string().exactOptional(),
    xrefs: z.array(TermXRefSchema).exactOptional(),
  })
  .meta({ ref: 'Term' })

export type Term = z.infer<typeof TermSchema>

export const RGDIDListRequestRequestBody = {
  content: { 'application/json': { schema: resolver(RGDIDListRequestSchema) } },
  description: 'data',
}
