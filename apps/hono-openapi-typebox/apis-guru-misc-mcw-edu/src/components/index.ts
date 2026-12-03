import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AnnotatedGeneRequestSchema = Type.Object(
  {
    accId: Type.Optional(Type.String()),
    evidenceCodes: Type.Optional(Type.Array(Type.String())),
    speciesTypeKeys: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'AnnotatedGeneRequest' },
)

export type AnnotatedGeneRequest = Static<typeof AnnotatedGeneRequestSchema>

export const AnnotationSchema = Type.Object(
  {
    annotatedObjectRgdId: Type.Optional(Type.Integer()),
    annotationExtension: Type.Optional(Type.String()),
    aspect: Type.Optional(Type.String()),
    createdBy: Type.Optional(Type.Integer()),
    createdDate: Type.Optional(Type.String({ format: 'date-time' })),
    dataSrc: Type.Optional(Type.String()),
    evidence: Type.Optional(Type.String()),
    geneProductFormId: Type.Optional(Type.String()),
    key: Type.Optional(Type.Integer()),
    lastModifiedBy: Type.Optional(Type.Integer()),
    lastModifiedDate: Type.Optional(Type.String({ format: 'date-time' })),
    notes: Type.Optional(Type.String()),
    objectName: Type.Optional(Type.String()),
    objectSymbol: Type.Optional(Type.String()),
    originalCreatedDate: Type.Optional(Type.String({ format: 'date-time' })),
    qualifier: Type.Optional(Type.String()),
    refRgdId: Type.Optional(Type.Integer()),
    relativeTo: Type.Optional(Type.String()),
    rgdObjectKey: Type.Optional(Type.Integer()),
    speciesTypeKey: Type.Optional(Type.Integer()),
    term: Type.Optional(Type.String()),
    termAcc: Type.Optional(Type.String()),
    withInfo: Type.Optional(Type.String()),
    xrefSource: Type.Optional(Type.String()),
  },
  { ref: 'Annotation' },
)

export type Annotation = Static<typeof AnnotationSchema>

export const AnnotationRequestSchema = Type.Object(
  {
    evidenceCodes: Type.Optional(Type.Array(Type.String())),
    ids: Type.Optional(Type.Array(Type.String())),
    speciesTypeKeys: Type.Optional(Type.Array(Type.Integer())),
    termAcc: Type.Optional(Type.String()),
  },
  { ref: 'AnnotationRequest' },
)

export type AnnotationRequest = Static<typeof AnnotationRequestSchema>

export const ChromosomeSchema = Type.Object(
  {
    chromosome: Type.Optional(Type.String()),
    contigCount: Type.Optional(Type.Integer()),
    gapCount: Type.Optional(Type.Integer()),
    gapLength: Type.Optional(Type.Integer()),
    genbankId: Type.Optional(Type.String()),
    mapKey: Type.Optional(Type.Integer()),
    ordinalNumber: Type.Optional(Type.Integer()),
    refseqId: Type.Optional(Type.String()),
    seqLength: Type.Optional(Type.Integer()),
  },
  { ref: 'Chromosome' },
)

export type Chromosome = Static<typeof ChromosomeSchema>

export const EnrichmentGeneRequestSchema = Type.Object(
  {
    accId: Type.Optional(Type.String()),
    geneSymbols: Type.Optional(Type.Array(Type.String())),
    species: Type.Optional(Type.String()),
  },
  { ref: 'EnrichmentGeneRequest' },
)

export type EnrichmentGeneRequest = Static<typeof EnrichmentGeneRequestSchema>

export const EnrichmentRequestSchema = Type.Object(
  {
    aspect: Type.Optional(Type.String()),
    genes: Type.Optional(Type.Array(Type.String())),
    species: Type.Optional(Type.String()),
  },
  { ref: 'EnrichmentRequest' },
)

export type EnrichmentRequest = Static<typeof EnrichmentRequestSchema>

export const GeneSchema = Type.Object(
  {
    agrDescription: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    ensemblFullName: Type.Optional(Type.String()),
    ensemblGeneSymbol: Type.Optional(Type.String()),
    ensemblGeneType: Type.Optional(Type.String()),
    geneSource: Type.Optional(Type.String()),
    key: Type.Optional(Type.Integer()),
    mergedDescription: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    ncbiAnnotStatus: Type.Optional(Type.String()),
    nomenReviewDate: Type.Optional(Type.String({ format: 'date-time' })),
    nomenSource: Type.Optional(Type.String()),
    notes: Type.Optional(Type.String()),
    refSeqStatus: Type.Optional(Type.String()),
    rgdId: Type.Optional(Type.Integer()),
    soAccId: Type.Optional(Type.String()),
    speciesTypeKey: Type.Optional(Type.Integer()),
    symbol: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    variant: Type.Optional(Type.Boolean()),
  },
  { ref: 'Gene' },
)

export type Gene = Static<typeof GeneSchema>

export const MapSchema = Type.Object(
  {
    dbsnpVersion: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    key: Type.Optional(Type.Integer()),
    methodKey: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    notes: Type.Optional(Type.String()),
    primaryRefAssembly: Type.Optional(Type.Boolean()),
    rank: Type.Optional(Type.Integer()),
    refSeqAssemblyAcc: Type.Optional(Type.String()),
    refSeqAssemblyName: Type.Optional(Type.String()),
    rgdId: Type.Optional(Type.Integer()),
    source: Type.Optional(Type.String()),
    speciesTypeKey: Type.Optional(Type.Integer()),
    ucscAssemblyId: Type.Optional(Type.String()),
    unit: Type.Optional(Type.String()),
    version: Type.Optional(Type.String()),
  },
  { ref: 'Map' },
)

export type Map = Static<typeof MapSchema>

export const MapPairSchema = Type.Object(
  { keyValue: Type.Optional(Type.String()), stringValue: Type.Optional(Type.String()) },
  { ref: 'MapPair' },
)

export type MapPair = Static<typeof MapPairSchema>

export const MappedGeneSchema = Type.Object(
  {
    chromosome: Type.Optional(Type.String()),
    gene: Type.Optional(GeneSchema),
    mapKey: Type.Optional(Type.Integer()),
    start: Type.Optional(Type.Integer()),
    stop: Type.Optional(Type.Integer()),
    strand: Type.Optional(Type.String()),
  },
  { ref: 'MappedGene' },
)

export type MappedGene = Static<typeof MappedGeneSchema>

export const MappedGenePositionSchema = Type.Object(
  {
    chromosome: Type.Optional(Type.String()),
    mapKey: Type.Optional(Type.Integer()),
    rgdId: Type.Optional(Type.Integer()),
    start: Type.Optional(Type.Integer()),
    stop: Type.Optional(Type.Integer()),
    strand: Type.Optional(Type.String()),
    symbol: Type.Optional(Type.String()),
  },
  { ref: 'MappedGenePosition' },
)

export type MappedGenePosition = Static<typeof MappedGenePositionSchema>

export const QTLSchema = Type.Object(
  {
    chromosome: Type.Optional(Type.String()),
    flank1RgdId: Type.Optional(Type.Integer()),
    flank2RgdId: Type.Optional(Type.Integer()),
    inheritanceType: Type.Optional(Type.String()),
    key: Type.Optional(Type.Integer()),
    linkageImage: Type.Optional(Type.String()),
    lod: Type.Optional(Type.Number()),
    lodImage: Type.Optional(Type.String()),
    mostSignificantCmoTerm: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    notes: Type.Optional(Type.String()),
    peakOffset: Type.Optional(Type.Integer()),
    peakRgdId: Type.Optional(Type.Integer()),
    pvalue: Type.Optional(Type.Number()),
    rgdId: Type.Optional(Type.Integer()),
    sourceUrl: Type.Optional(Type.String()),
    speciesTypeKey: Type.Optional(Type.Integer()),
    symbol: Type.Optional(Type.String()),
    variance: Type.Optional(Type.Number()),
  },
  { ref: 'QTL' },
)

export type QTL = Static<typeof QTLSchema>

export const MappedQTLSchema = Type.Object(
  {
    chromosome: Type.Optional(Type.String()),
    mapKey: Type.Optional(Type.Integer()),
    qtl: Type.Optional(QTLSchema),
    start: Type.Optional(Type.Integer()),
    stop: Type.Optional(Type.Integer()),
    strand: Type.Optional(Type.String()),
  },
  { ref: 'MappedQTL' },
)

export type MappedQTL = Static<typeof MappedQTLSchema>

export const SSLPSchema = Type.Object(
  {
    expectedSize: Type.Optional(Type.Integer()),
    forwardSeq: Type.Optional(Type.String()),
    key: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    notes: Type.Optional(Type.String()),
    reverseSeq: Type.Optional(Type.String()),
    rgdId: Type.Optional(Type.Integer()),
    speciesTypeKey: Type.Optional(Type.Integer()),
    sslpType: Type.Optional(Type.String()),
    templateSeq: Type.Optional(Type.String()),
  },
  { ref: 'SSLP' },
)

export type SSLP = Static<typeof SSLPSchema>

export const MappedSSLPSchema = Type.Object(
  {
    chromosome: Type.Optional(Type.String()),
    mapKey: Type.Optional(Type.Integer()),
    sslp: Type.Optional(SSLPSchema),
    start: Type.Optional(Type.Integer()),
    stop: Type.Optional(Type.Integer()),
    strand: Type.Optional(Type.String()),
  },
  { ref: 'MappedSSLP' },
)

export type MappedSSLP = Static<typeof MappedSSLPSchema>

export const OrthologRequestSchema = Type.Object(
  {
    rgdIds: Type.Optional(Type.Array(Type.Integer())),
    speciesTypeKeys: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'OrthologRequest' },
)

export type OrthologRequest = Static<typeof OrthologRequestSchema>

export const PathwayObjectSchema = Type.Object(
  {
    accId: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    objDesc: Type.Optional(Type.String()),
    objName: Type.Optional(Type.String()),
    typeId: Type.Optional(Type.Integer()),
    typeName: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    xdb_key: Type.Optional(Type.Integer()),
  },
  { ref: 'PathwayObject' },
)

export type PathwayObject = Static<typeof PathwayObjectSchema>

export const ReferenceSchema = Type.Object(
  {
    citation: Type.Optional(Type.String()),
    doi: Type.Optional(Type.String()),
    editors: Type.Optional(Type.String()),
    issue: Type.Optional(Type.String()),
    key: Type.Optional(Type.Integer()),
    notes: Type.Optional(Type.String()),
    pages: Type.Optional(Type.String()),
    pubDate: Type.Optional(Type.String({ format: 'date-time' })),
    pubStatus: Type.Optional(Type.String()),
    publication: Type.Optional(Type.String()),
    publisher: Type.Optional(Type.String()),
    publisherCity: Type.Optional(Type.String()),
    refAbstract: Type.Optional(Type.String()),
    referenceType: Type.Optional(Type.String()),
    rgdId: Type.Optional(Type.Integer()),
    speciesTypeKey: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.String()),
    urlWebReference: Type.Optional(Type.String()),
    volume: Type.Optional(Type.String()),
  },
  { ref: 'Reference' },
)

export type Reference = Static<typeof ReferenceSchema>

export const PathwaySchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    hasAlteredPath: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    objectList: Type.Optional(Type.Array(PathwayObjectSchema)),
    pathwayCategories: Type.Optional(Type.Array(Type.String())),
    referenceList: Type.Optional(Type.Array(ReferenceSchema)),
  },
  { ref: 'Pathway' },
)

export type Pathway = Static<typeof PathwaySchema>

export const RGDIDListRequestSchema = Type.Object(
  { rgdIds: Type.Optional(Type.Array(Type.Integer())) },
  { ref: 'RGDIDListRequest' },
)

export type RGDIDListRequest = Static<typeof RGDIDListRequestSchema>

export const StatusSchema = Type.Object(
  {
    cryopreservedEmbryo: Type.Optional(Type.Boolean()),
    cryopreservedSperm: Type.Optional(Type.Boolean()),
    cryorecovery: Type.Optional(Type.Boolean()),
    key: Type.Optional(Type.Integer()),
    liveAnimals: Type.Optional(Type.Boolean()),
    statusDate: Type.Optional(Type.String({ format: 'date-time' })),
    strainRgdId: Type.Optional(Type.Integer()),
  },
  { ref: 'Status' },
)

export type Status = Static<typeof StatusSchema>

export const StrainSchema = Type.Object(
  {
    backgroundStrainRgdId: Type.Optional(Type.Integer()),
    chrAltered: Type.Optional(Type.String()),
    color: Type.Optional(Type.String()),
    geneticStatus: Type.Optional(Type.String()),
    genetics: Type.Optional(Type.String()),
    imageUrl: Type.Optional(Type.String()),
    inbredGen: Type.Optional(Type.String()),
    key: Type.Optional(Type.Integer()),
    lastStatus: Type.Optional(Type.String()),
    lastStatusObject: Type.Optional(StatusSchema),
    modificationMethod: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    notes: Type.Optional(Type.String()),
    origin: Type.Optional(Type.String()),
    researchUse: Type.Optional(Type.String()),
    rgdId: Type.Optional(Type.Integer()),
    source: Type.Optional(Type.String()),
    speciesTypeKey: Type.Optional(Type.Integer()),
    statusLog: Type.Optional(Type.Array(StatusSchema)),
    strain: Type.Optional(Type.String()),
    strainTypeName: Type.Optional(Type.String()),
    substrain: Type.Optional(Type.String()),
    symbol: Type.Optional(Type.String()),
  },
  { ref: 'Strain' },
)

export type Strain = Static<typeof StrainSchema>

export const TermXRefSchema = Type.Object(
  {
    key: Type.Optional(Type.Integer()),
    termAcc: Type.Optional(Type.String()),
    xrefDescription: Type.Optional(Type.String()),
    xrefValue: Type.Optional(Type.String()),
  },
  { ref: 'TermXRef' },
)

export type TermXRef = Static<typeof TermXRefSchema>

export const TermSchema = Type.Object(
  {
    accId: Type.Optional(Type.String()),
    comment: Type.Optional(Type.String()),
    createdBy: Type.Optional(Type.String()),
    creationDate: Type.Optional(Type.String({ format: 'date-time' })),
    definition: Type.Optional(Type.String()),
    modificationDate: Type.Optional(Type.String({ format: 'date-time' })),
    obsolete: Type.Optional(Type.Integer()),
    ontologyId: Type.Optional(Type.String()),
    term: Type.Optional(Type.String()),
    xrefs: Type.Optional(Type.Array(TermXRefSchema)),
  },
  { ref: 'Term' },
)

export type Term = Static<typeof TermSchema>

export const RGDIDListRequestRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(RGDIDListRequestSchema)) } },
  description: 'data',
}
