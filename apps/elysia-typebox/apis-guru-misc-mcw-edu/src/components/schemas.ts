import { t } from 'elysia'

export const AnnotatedGeneRequestSchema = t.Object(
  {
    accId: t.Optional(t.String()),
    evidenceCodes: t.Optional(t.Array(t.String())),
    speciesTypeKeys: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
  },
  { title: 'AnnotatedGeneRequest' },
)

export const AnnotationSchema = t.Object(
  {
    annotatedObjectRgdId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    annotationExtension: t.Optional(t.String()),
    aspect: t.Optional(t.String()),
    createdBy: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    createdDate: t.Optional(t.Date()),
    dataSrc: t.Optional(t.String()),
    evidence: t.Optional(t.String()),
    geneProductFormId: t.Optional(t.String()),
    key: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    lastModifiedBy: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    lastModifiedDate: t.Optional(t.Date()),
    notes: t.Optional(t.String()),
    objectName: t.Optional(t.String()),
    objectSymbol: t.Optional(t.String()),
    originalCreatedDate: t.Optional(t.Date()),
    qualifier: t.Optional(t.String()),
    refRgdId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    relativeTo: t.Optional(t.String()),
    rgdObjectKey: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    speciesTypeKey: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    term: t.Optional(t.String()),
    termAcc: t.Optional(t.String()),
    withInfo: t.Optional(t.String()),
    xrefSource: t.Optional(t.String()),
  },
  { title: 'Annotation' },
)

export const AnnotationRequestSchema = t.Object(
  {
    evidenceCodes: t.Optional(t.Array(t.String())),
    ids: t.Optional(t.Array(t.String())),
    speciesTypeKeys: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    termAcc: t.Optional(t.String()),
  },
  { title: 'AnnotationRequest' },
)

export const ChromosomeSchema = t.Object(
  {
    chromosome: t.Optional(t.String()),
    contigCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    gapCount: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    gapLength: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    genbankId: t.Optional(t.String()),
    mapKey: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ordinalNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    refseqId: t.Optional(t.String()),
    seqLength: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { title: 'Chromosome' },
)

export const EnrichmentGeneRequestSchema = t.Object(
  {
    accId: t.Optional(t.String()),
    geneSymbols: t.Optional(t.Array(t.String())),
    species: t.Optional(t.String()),
  },
  { title: 'EnrichmentGeneRequest' },
)

export const EnrichmentRequestSchema = t.Object(
  {
    aspect: t.Optional(t.String()),
    genes: t.Optional(t.Array(t.String())),
    species: t.Optional(t.String()),
  },
  { title: 'EnrichmentRequest' },
)

export const GeneSchema = t.Object(
  {
    agrDescription: t.Optional(t.String()),
    description: t.Optional(t.String()),
    ensemblFullName: t.Optional(t.String()),
    ensemblGeneSymbol: t.Optional(t.String()),
    ensemblGeneType: t.Optional(t.String()),
    geneSource: t.Optional(t.String()),
    key: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    mergedDescription: t.Optional(t.String()),
    name: t.Optional(t.String()),
    ncbiAnnotStatus: t.Optional(t.String()),
    nomenReviewDate: t.Optional(t.Date()),
    nomenSource: t.Optional(t.String()),
    notes: t.Optional(t.String()),
    refSeqStatus: t.Optional(t.String()),
    rgdId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    soAccId: t.Optional(t.String()),
    speciesTypeKey: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    symbol: t.Optional(t.String()),
    type: t.Optional(t.String()),
    variant: t.Optional(t.Boolean()),
  },
  { title: 'Gene' },
)

export const MapSchema = t.Object(
  {
    dbsnpVersion: t.Optional(t.String()),
    description: t.Optional(t.String()),
    key: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    methodKey: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    name: t.Optional(t.String()),
    notes: t.Optional(t.String()),
    primaryRefAssembly: t.Optional(t.Boolean()),
    rank: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    refSeqAssemblyAcc: t.Optional(t.String()),
    refSeqAssemblyName: t.Optional(t.String()),
    rgdId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    source: t.Optional(t.String()),
    speciesTypeKey: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ucscAssemblyId: t.Optional(t.String()),
    unit: t.Optional(t.String()),
    version: t.Optional(t.String()),
  },
  { title: 'Map' },
)

export const MapPairSchema = t.Object(
  { keyValue: t.Optional(t.String()), stringValue: t.Optional(t.String()) },
  { title: 'MapPair' },
)

export const MappedGeneSchema = t.Object(
  {
    chromosome: t.Optional(t.String()),
    gene: t.Optional(GeneSchema),
    mapKey: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    start: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    stop: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    strand: t.Optional(t.String()),
  },
  { title: 'MappedGene' },
)

export const MappedGenePositionSchema = t.Object(
  {
    chromosome: t.Optional(t.String()),
    mapKey: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    rgdId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    start: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    stop: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    strand: t.Optional(t.String()),
    symbol: t.Optional(t.String()),
  },
  { title: 'MappedGenePosition' },
)

export const QTLSchema = t.Object(
  {
    chromosome: t.Optional(t.String()),
    flank1RgdId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    flank2RgdId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    inheritanceType: t.Optional(t.String()),
    key: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    linkageImage: t.Optional(t.String()),
    lod: t.Optional(t.Number({ format: 'double' })),
    lodImage: t.Optional(t.String()),
    mostSignificantCmoTerm: t.Optional(t.String()),
    name: t.Optional(t.String()),
    notes: t.Optional(t.String()),
    peakOffset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    peakRgdId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pvalue: t.Optional(t.Number({ format: 'double' })),
    rgdId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sourceUrl: t.Optional(t.String()),
    speciesTypeKey: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    symbol: t.Optional(t.String()),
    variance: t.Optional(t.Number({ format: 'double' })),
  },
  { title: 'QTL' },
)

export const MappedQTLSchema = t.Object(
  {
    chromosome: t.Optional(t.String()),
    mapKey: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    qtl: t.Optional(QTLSchema),
    start: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    stop: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    strand: t.Optional(t.String()),
  },
  { title: 'MappedQTL' },
)

export const SSLPSchema = t.Object(
  {
    expectedSize: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    forwardSeq: t.Optional(t.String()),
    key: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.String()),
    notes: t.Optional(t.String()),
    reverseSeq: t.Optional(t.String()),
    rgdId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    speciesTypeKey: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    sslpType: t.Optional(t.String()),
    templateSeq: t.Optional(t.String()),
  },
  { title: 'SSLP' },
)

export const MappedSSLPSchema = t.Object(
  {
    chromosome: t.Optional(t.String()),
    mapKey: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sslp: t.Optional(SSLPSchema),
    start: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    stop: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    strand: t.Optional(t.String()),
  },
  { title: 'MappedSSLP' },
)

export const OrthologRequestSchema = t.Object(
  {
    rgdIds: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    speciesTypeKeys: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
  },
  { title: 'OrthologRequest' },
)

export const PathwayObjectSchema = t.Object(
  {
    accId: t.Optional(t.String()),
    id: t.Optional(t.String()),
    objDesc: t.Optional(t.String()),
    objName: t.Optional(t.String()),
    typeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    typeName: t.Optional(t.String()),
    url: t.Optional(t.String()),
    xdb_key: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { title: 'PathwayObject' },
)

export const ReferenceSchema = t.Object(
  {
    citation: t.Optional(t.String()),
    doi: t.Optional(t.String()),
    editors: t.Optional(t.String()),
    issue: t.Optional(t.String()),
    key: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    notes: t.Optional(t.String()),
    pages: t.Optional(t.String()),
    pubDate: t.Optional(t.Date()),
    pubStatus: t.Optional(t.String()),
    publication: t.Optional(t.String()),
    publisher: t.Optional(t.String()),
    publisherCity: t.Optional(t.String()),
    refAbstract: t.Optional(t.String()),
    referenceType: t.Optional(t.String()),
    rgdId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    speciesTypeKey: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    title: t.Optional(t.String()),
    urlWebReference: t.Optional(t.String()),
    volume: t.Optional(t.String()),
  },
  { title: 'Reference' },
)

export const PathwaySchema = t.Object(
  {
    description: t.Optional(t.String()),
    hasAlteredPath: t.Optional(t.String()),
    id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    objectList: t.Optional(t.Array(PathwayObjectSchema)),
    pathwayCategories: t.Optional(t.Array(t.String())),
    referenceList: t.Optional(t.Array(ReferenceSchema)),
  },
  { title: 'Pathway' },
)

export const RGDIDListRequestSchema = t.Object(
  {
    rgdIds: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
  },
  { title: 'RGDIDListRequest' },
)

export const StatusSchema = t.Object(
  {
    cryopreservedEmbryo: t.Optional(t.Boolean()),
    cryopreservedSperm: t.Optional(t.Boolean()),
    cryorecovery: t.Optional(t.Boolean()),
    key: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    liveAnimals: t.Optional(t.Boolean()),
    statusDate: t.Optional(t.Date()),
    strainRgdId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { title: 'Status' },
)

export const StrainSchema = t.Object(
  {
    backgroundStrainRgdId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    chrAltered: t.Optional(t.String()),
    color: t.Optional(t.String()),
    geneticStatus: t.Optional(t.String()),
    genetics: t.Optional(t.String()),
    imageUrl: t.Optional(t.String()),
    inbredGen: t.Optional(t.String()),
    key: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    lastStatus: t.Optional(t.String()),
    lastStatusObject: t.Optional(StatusSchema),
    modificationMethod: t.Optional(t.String()),
    name: t.Optional(t.String()),
    notes: t.Optional(t.String()),
    origin: t.Optional(t.String()),
    researchUse: t.Optional(t.String()),
    rgdId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    source: t.Optional(t.String()),
    speciesTypeKey: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    statusLog: t.Optional(t.Array(StatusSchema)),
    strain: t.Optional(t.String()),
    strainTypeName: t.Optional(t.String()),
    substrain: t.Optional(t.String()),
    symbol: t.Optional(t.String()),
  },
  { title: 'Strain' },
)

export const TermXRefSchema = t.Object(
  {
    key: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    termAcc: t.Optional(t.String()),
    xrefDescription: t.Optional(t.String()),
    xrefValue: t.Optional(t.String()),
  },
  { title: 'TermXRef' },
)

export const TermSchema = t.Object(
  {
    accId: t.Optional(t.String()),
    comment: t.Optional(t.String()),
    createdBy: t.Optional(t.String()),
    creationDate: t.Optional(t.Date()),
    definition: t.Optional(t.String()),
    modificationDate: t.Optional(t.Date()),
    obsolete: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ontologyId: t.Optional(t.String()),
    term: t.Optional(t.String()),
    xrefs: t.Optional(t.Array(TermXRefSchema)),
  },
  { title: 'Term' },
)
