import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AnnotatedGeneRequestSchema = v.partial(
  v.object({
    accId: v.string(),
    evidenceCodes: v.array(v.string()),
    speciesTypeKeys: v.array(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type AnnotatedGeneRequest = v.InferOutput<typeof AnnotatedGeneRequestSchema>

export const AnnotationSchema = v.partial(
  v.object({
    annotatedObjectRgdId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    annotationExtension: v.string(),
    aspect: v.string(),
    createdBy: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    createdDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dataSrc: v.string(),
    evidence: v.string(),
    geneProductFormId: v.string(),
    key: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lastModifiedBy: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    lastModifiedDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    notes: v.string(),
    objectName: v.string(),
    objectSymbol: v.string(),
    originalCreatedDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    qualifier: v.string(),
    refRgdId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    relativeTo: v.string(),
    rgdObjectKey: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    speciesTypeKey: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    term: v.string(),
    termAcc: v.string(),
    withInfo: v.string(),
    xrefSource: v.string(),
  }),
)

export type Annotation = v.InferOutput<typeof AnnotationSchema>

export const AnnotationRequestSchema = v.partial(
  v.object({
    evidenceCodes: v.array(v.string()),
    ids: v.array(v.string()),
    speciesTypeKeys: v.array(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    termAcc: v.string(),
  }),
)

export type AnnotationRequest = v.InferOutput<typeof AnnotationRequestSchema>

export const ChromosomeSchema = v.partial(
  v.object({
    chromosome: v.string(),
    contigCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    gapCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    gapLength: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    genbankId: v.string(),
    mapKey: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ordinalNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    refseqId: v.string(),
    seqLength: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type Chromosome = v.InferOutput<typeof ChromosomeSchema>

export const EnrichmentGeneRequestSchema = v.partial(
  v.object({ accId: v.string(), geneSymbols: v.array(v.string()), species: v.string() }),
)

export type EnrichmentGeneRequest = v.InferOutput<typeof EnrichmentGeneRequestSchema>

export const EnrichmentRequestSchema = v.partial(
  v.object({ aspect: v.string(), genes: v.array(v.string()), species: v.string() }),
)

export type EnrichmentRequest = v.InferOutput<typeof EnrichmentRequestSchema>

export const GeneSchema = v.partial(
  v.object({
    agrDescription: v.string(),
    description: v.string(),
    ensemblFullName: v.string(),
    ensemblGeneSymbol: v.string(),
    ensemblGeneType: v.string(),
    geneSource: v.string(),
    key: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    mergedDescription: v.string(),
    name: v.string(),
    ncbiAnnotStatus: v.string(),
    nomenReviewDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    nomenSource: v.string(),
    notes: v.string(),
    refSeqStatus: v.string(),
    rgdId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    soAccId: v.string(),
    speciesTypeKey: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    symbol: v.string(),
    type: v.string(),
    variant: v.boolean(),
  }),
)

export type Gene = v.InferOutput<typeof GeneSchema>

export const MapSchema = v.partial(
  v.object({
    dbsnpVersion: v.string(),
    description: v.string(),
    key: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    methodKey: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.string(),
    notes: v.string(),
    primaryRefAssembly: v.boolean(),
    rank: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    refSeqAssemblyAcc: v.string(),
    refSeqAssemblyName: v.string(),
    rgdId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    source: v.string(),
    speciesTypeKey: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    ucscAssemblyId: v.string(),
    unit: v.string(),
    version: v.string(),
  }),
)

export type Map = v.InferOutput<typeof MapSchema>

export const MapPairSchema = v.partial(v.object({ keyValue: v.string(), stringValue: v.string() }))

export type MapPair = v.InferOutput<typeof MapPairSchema>

export const MappedGeneSchema = v.partial(
  v.object({
    chromosome: v.string(),
    gene: GeneSchema,
    mapKey: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    start: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    stop: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    strand: v.string(),
  }),
)

export type MappedGene = v.InferOutput<typeof MappedGeneSchema>

export const MappedGenePositionSchema = v.partial(
  v.object({
    chromosome: v.string(),
    mapKey: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    rgdId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    start: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    stop: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    strand: v.string(),
    symbol: v.string(),
  }),
)

export type MappedGenePosition = v.InferOutput<typeof MappedGenePositionSchema>

export const QTLSchema = v.partial(
  v.object({
    chromosome: v.string(),
    flank1RgdId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    flank2RgdId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    inheritanceType: v.string(),
    key: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    linkageImage: v.string(),
    lod: v.number(),
    lodImage: v.string(),
    mostSignificantCmoTerm: v.string(),
    name: v.string(),
    notes: v.string(),
    peakOffset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    peakRgdId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pvalue: v.number(),
    rgdId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sourceUrl: v.string(),
    speciesTypeKey: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    symbol: v.string(),
    variance: v.number(),
  }),
)

export type QTL = v.InferOutput<typeof QTLSchema>

export const MappedQTLSchema = v.partial(
  v.object({
    chromosome: v.string(),
    mapKey: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    qtl: QTLSchema,
    start: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    stop: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    strand: v.string(),
  }),
)

export type MappedQTL = v.InferOutput<typeof MappedQTLSchema>

export const SSLPSchema = v.partial(
  v.object({
    expectedSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    forwardSeq: v.string(),
    key: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.string(),
    notes: v.string(),
    reverseSeq: v.string(),
    rgdId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    speciesTypeKey: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    sslpType: v.string(),
    templateSeq: v.string(),
  }),
)

export type SSLP = v.InferOutput<typeof SSLPSchema>

export const MappedSSLPSchema = v.partial(
  v.object({
    chromosome: v.string(),
    mapKey: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sslp: SSLPSchema,
    start: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    stop: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    strand: v.string(),
  }),
)

export type MappedSSLP = v.InferOutput<typeof MappedSSLPSchema>

export const OrthologRequestSchema = v.partial(
  v.object({
    rgdIds: v.array(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    speciesTypeKeys: v.array(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type OrthologRequest = v.InferOutput<typeof OrthologRequestSchema>

export const PathwayObjectSchema = v.partial(
  v.object({
    accId: v.string(),
    id: v.string(),
    objDesc: v.string(),
    objName: v.string(),
    typeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    typeName: v.string(),
    url: v.string(),
    xdb_key: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PathwayObject = v.InferOutput<typeof PathwayObjectSchema>

export const ReferenceSchema = v.partial(
  v.object({
    citation: v.string(),
    doi: v.string(),
    editors: v.string(),
    issue: v.string(),
    key: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    notes: v.string(),
    pages: v.string(),
    pubDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    pubStatus: v.string(),
    publication: v.string(),
    publisher: v.string(),
    publisherCity: v.string(),
    refAbstract: v.string(),
    referenceType: v.string(),
    rgdId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    speciesTypeKey: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    title: v.string(),
    urlWebReference: v.string(),
    volume: v.string(),
  }),
)

export type Reference = v.InferOutput<typeof ReferenceSchema>

export const PathwaySchema = v.partial(
  v.object({
    description: v.string(),
    hasAlteredPath: v.string(),
    id: v.string(),
    name: v.string(),
    objectList: v.array(PathwayObjectSchema),
    pathwayCategories: v.array(v.string()),
    referenceList: v.array(ReferenceSchema),
  }),
)

export type Pathway = v.InferOutput<typeof PathwaySchema>

export const RGDIDListRequestSchema = v.partial(
  v.object({
    rgdIds: v.array(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type RGDIDListRequest = v.InferOutput<typeof RGDIDListRequestSchema>

export const StatusSchema = v.partial(
  v.object({
    cryopreservedEmbryo: v.boolean(),
    cryopreservedSperm: v.boolean(),
    cryorecovery: v.boolean(),
    key: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    liveAnimals: v.boolean(),
    statusDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    strainRgdId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const StrainSchema = v.partial(
  v.object({
    backgroundStrainRgdId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    chrAltered: v.string(),
    color: v.string(),
    geneticStatus: v.string(),
    genetics: v.string(),
    imageUrl: v.string(),
    inbredGen: v.string(),
    key: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lastStatus: v.string(),
    lastStatusObject: StatusSchema,
    modificationMethod: v.string(),
    name: v.string(),
    notes: v.string(),
    origin: v.string(),
    researchUse: v.string(),
    rgdId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    source: v.string(),
    speciesTypeKey: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    statusLog: v.array(StatusSchema),
    strain: v.string(),
    strainTypeName: v.string(),
    substrain: v.string(),
    symbol: v.string(),
  }),
)

export type Strain = v.InferOutput<typeof StrainSchema>

export const TermXRefSchema = v.partial(
  v.object({
    key: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    termAcc: v.string(),
    xrefDescription: v.string(),
    xrefValue: v.string(),
  }),
)

export type TermXRef = v.InferOutput<typeof TermXRefSchema>

export const TermSchema = v.partial(
  v.object({
    accId: v.string(),
    comment: v.string(),
    createdBy: v.string(),
    creationDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    definition: v.string(),
    modificationDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    obsolete: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ontologyId: v.string(),
    term: v.string(),
    xrefs: v.array(TermXRefSchema),
  }),
)

export type Term = v.InferOutput<typeof TermSchema>

export const RGDIDListRequestRequestBody = {
  content: { 'application/json': { schema: RGDIDListRequestSchema } },
  description: 'data',
}

export const getAgrAffectedGenomicModelsTaxonIdHandler = defineHandler({
  param: v.object({ taxonId: v.string() }),
})

export const getAgrAllelesTaxonIdHandler = defineHandler({
  param: v.object({ taxonId: v.string() }),
})

export const getAgrExpressionTaxonIdHandler = defineHandler({
  param: v.object({ taxonId: v.string() }),
})

export const getAgrPhenotypesTaxonIdHandler = defineHandler({
  param: v.object({ taxonId: v.string() }),
})

export const getAgrVariantsTaxonIdHandler = defineHandler({
  param: v.object({ taxonId: v.string() }),
})

export const getAgrTaxonIdHandler = defineHandler({ param: v.object({ taxonId: v.string() }) })

export const postAnnotationsIndexHandler = defineHandler({ json: AnnotationRequestSchema })

export const getAnnotationsAccIdRgdIdHandler = defineHandler({
  param: v.object({
    rgdId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getAnnotationsCountAccIdIncludeChildrenHandler = defineHandler({
  param: v.object({
    accId: v.string(),
    includeChildren: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
  }),
})

export const getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenHandler = defineHandler({
  param: v.object({
    accId: v.string(),
    speciesTypeKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    includeChildren: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
  }),
})

export const getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectTypeHandler = defineHandler(
  {
    param: v.object({
      accId: v.string(),
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      includeChildren: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      objectType: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  },
)

export const getAnnotationsReferenceRefRgdIdHandler = defineHandler({
  param: v.object({
    refRgdId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getAnnotationsRgdIdRgdIdHandler = defineHandler({
  param: v.object({
    rgdId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getAnnotationsRgdIdRgdIdOntologyPrefixHandler = defineHandler({
  param: v.object({
    rgdId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    ontologyPrefix: v.string(),
  }),
})

export const getAnnotationsAccIdRgdIdHandler2 = defineHandler({
  param: v.object({
    accId: v.string(),
    rgdId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getAnnotationsAccIdSpeciesTypeKeyIncludeChildrenHandler = defineHandler({
  param: v.object({
    accId: v.string(),
    speciesTypeKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    includeChildren: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
  }),
})

export const postEnrichmentAnnotatedGenesHandler = defineHandler({
  json: EnrichmentGeneRequestSchema,
})

export const postEnrichmentDataHandler = defineHandler({ json: EnrichmentRequestSchema })

export const getGenesAffyIdAffyIdSpeciesTypeKeyHandler = defineHandler({
  param: v.object({
    affyId: v.string(),
    speciesTypeKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getGenesAliasAliasSymbolSpeciesTypeKeyHandler = defineHandler({
  param: v.object({
    aliasSymbol: v.string(),
    speciesTypeKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getGenesAlleleRgdIdHandler = defineHandler({
  param: v.object({
    rgdId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const postGenesAnnotationHandler = defineHandler({ json: AnnotatedGeneRequestSchema })

export const getGenesAnnotationAccIdHandler = defineHandler({
  param: v.object({ accId: v.string() }),
})

export const getGenesAnnotationAccIdSpeciesTypeKeyHandler = defineHandler({
  param: v.object({
    accId: v.string(),
    speciesTypeKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getGenesKeywordKeywordSpeciesTypeKeyHandler = defineHandler({
  param: v.object({
    keyword: v.string(),
    speciesTypeKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getGenesMapMapKeyHandler = defineHandler({
  param: v.object({
    mapKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getGenesMappedChrStartStopMapKeyHandler = defineHandler({
  param: v.object({
    chr: v.string(),
    start: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    stop: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    mapKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const postGenesOrthologsHandler = defineHandler({ json: OrthologRequestSchema })

export const getGenesOrthologsRgdIdHandler = defineHandler({
  param: v.object({
    rgdId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getGenesRegionChrStartStopMapKeyHandler = defineHandler({
  param: v.object({
    chr: v.string(),
    start: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    stop: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    mapKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getGenesSpeciesSpeciesTypeKeyHandler = defineHandler({
  param: v.object({
    speciesTypeKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getGenesChrStartStopMapKeyHandler = defineHandler({
  param: v.object({
    chr: v.string(),
    start: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    stop: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    mapKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getGenesRgdIdHandler = defineHandler({
  param: v.object({
    rgdId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getGenesSymbolSpeciesTypeKeyHandler = defineHandler({
  param: v.object({
    symbol: v.string(),
    speciesTypeKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getLookupGeneTypesHandler = defineHandler({})

export const postLookupIdMapEnsemblGeneHandler = defineHandler({ json: RGDIDListRequestSchema })

export const getLookupIdMapEnsemblGeneRgdIdHandler = defineHandler({
  param: v.object({
    rgdId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const postLookupIdMapEnsemblProteinHandler = defineHandler({ json: RGDIDListRequestSchema })

export const getLookupIdMapEnsemblProteinRgdIdHandler = defineHandler({
  param: v.object({
    rgdId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const postLookupIdMapEnsemblTranscriptHandler = defineHandler({
  json: RGDIDListRequestSchema,
})

export const getLookupIdMapEnsemblTranscriptRgdIdHandler = defineHandler({
  param: v.object({
    rgdId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const postLookupIdMapGTExHandler = defineHandler({ json: RGDIDListRequestSchema })

export const getLookupIdMapGTExRgdIdHandler = defineHandler({
  param: v.object({
    rgdId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const postLookupIdMapGenBankNucleotideHandler = defineHandler({
  json: RGDIDListRequestSchema,
})

export const getLookupIdMapGenBankNucleotideRgdIdHandler = defineHandler({
  param: v.object({
    rgdId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const postLookupIdMapGenBankProteinHandler = defineHandler({ json: RGDIDListRequestSchema })

export const getLookupIdMapGenBankProteinRgdIdHandler = defineHandler({
  param: v.object({
    rgdId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const postLookupIdMapHGNCHandler = defineHandler({ json: RGDIDListRequestSchema })

export const getLookupIdMapHGNCRgdIdHandler = defineHandler({
  param: v.object({
    rgdId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const postLookupIdMapMGIHandler = defineHandler({ json: RGDIDListRequestSchema })

export const getLookupIdMapMGIRgdIdHandler = defineHandler({
  param: v.object({
    rgdId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const postLookupIdMapNCBIGeneHandler = defineHandler({ json: RGDIDListRequestSchema })

export const getLookupIdMapNCBIGeneRgdIdHandler = defineHandler({
  param: v.object({
    rgdId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const postLookupIdMapUniProtHandler = defineHandler({ json: RGDIDListRequestSchema })

export const getLookupIdMapUniProtRgdIdHandler = defineHandler({
  param: v.object({
    rgdId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getLookupMapsSpeciesTypeKeyHandler = defineHandler({
  param: v.object({
    speciesTypeKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getLookupSpeciesTypeKeysHandler = defineHandler({})

export const getLookupStandardUnitAccIdHandler = defineHandler({
  param: v.object({ accId: v.string() }),
})

export const getMapsChrChromosomeMapKeyHandler = defineHandler({
  param: v.object({
    chromosome: v.string(),
    mapKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getMapsChrMapKeyHandler = defineHandler({
  param: v.object({
    mapKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getMapsSpeciesTypeKeyHandler = defineHandler({
  param: v.object({
    speciesTypeKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getOntologyOntAccIdHandler = defineHandler({ param: v.object({ accId: v.string() }) })

export const getOntologyTermAccId1AccId2Handler = defineHandler({
  param: v.object({ accId1: v.string(), accId2: v.string() }),
})

export const getOntologyTermAccIdHandler = defineHandler({ param: v.object({ accId: v.string() }) })

export const getPathwaysDiagramsSearchSearchStringHandler = defineHandler({
  param: v.object({ searchString: v.string() }),
})

export const getPathwaysDiagramsForCategoryCategoryHandler = defineHandler({
  param: v.object({ category: v.string() }),
})

export const getPhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermStringHandler = defineHandler({
  param: v.object({
    speciesTypeKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    refRgdId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    termString: v.string(),
  }),
})

export const getPhenotypePhenominerChartSpeciesTypeKeyTermStringHandler = defineHandler({
  param: v.object({
    speciesTypeKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    termString: v.string(),
  }),
})

export const getQtlsMappedChrStartStopMapKeyHandler = defineHandler({
  param: v.object({
    chr: v.string(),
    start: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    stop: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    mapKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getQtlsChrStartStopMapKeyHandler = defineHandler({
  param: v.object({
    chr: v.string(),
    start: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    stop: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    mapKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getQtlsRgdIdHandler = defineHandler({
  param: v.object({
    rgdId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getSslpsMappedChrStartStopMapKeyHandler = defineHandler({
  param: v.object({
    chr: v.string(),
    start: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    stop: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    mapKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: v.object({
    speciesTypeKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    dateYYYYMMDD: v.string(),
  }),
})

export const getStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: v.object({
    speciesTypeKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    dateYYYYMMDD: v.string(),
  }),
})

export const getStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: v.object({
    speciesTypeKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    dateYYYYMMDD: v.string(),
  }),
})

export const getStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: v.object({
    speciesTypeKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    dateYYYYMMDD: v.string(),
  }),
})

export const getStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: v.object({
    speciesTypeKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    dateYYYYMMDD: v.string(),
  }),
})

export const getStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDDHandler = defineHandler({
  param: v.object({
    speciesTypeKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    objectKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    dateYYYYMMDD: v.string(),
  }),
})

export const getStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: v.object({
    speciesTypeKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    dateYYYYMMDD: v.string(),
  }),
})

export const getStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: v.object({
    speciesTypeKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    dateYYYYMMDD: v.string(),
  }),
})

export const getStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: v.object({
    speciesTypeKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    dateYYYYMMDD: v.string(),
  }),
})

export const getStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: v.object({
    speciesTypeKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    dateYYYYMMDD: v.string(),
  }),
})

export const getStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: v.object({
    speciesTypeKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    dateYYYYMMDD: v.string(),
  }),
})

export const getStatsCountXdbSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: v.object({
    speciesTypeKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    dateYYYYMMDD: v.string(),
  }),
})

export const getStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateFromYYYYMMDD: v.string(),
      dateToYYYYMMDD: v.string(),
    }),
  })

export const getStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateFromYYYYMMDD: v.string(),
      dateToYYYYMMDD: v.string(),
    }),
  })

export const getStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateFromYYYYMMDD: v.string(),
      dateToYYYYMMDD: v.string(),
    }),
  })

export const getStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateFromYYYYMMDD: v.string(),
      dateToYYYYMMDD: v.string(),
    }),
  })

export const getStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateFromYYYYMMDD: v.string(),
      dateToYYYYMMDD: v.string(),
    }),
  })

export const getStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      objectKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateFromYYYYMMDD: v.string(),
      dateToYYYYMMDD: v.string(),
    }),
  })

export const getStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateFromYYYYMMDD: v.string(),
      dateToYYYYMMDD: v.string(),
    }),
  })

export const getStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateFromYYYYMMDD: v.string(),
      dateToYYYYMMDD: v.string(),
    }),
  })

export const getStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateFromYYYYMMDD: v.string(),
      dateToYYYYMMDD: v.string(),
    }),
  })

export const getStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateFromYYYYMMDD: v.string(),
      dateToYYYYMMDD: v.string(),
    }),
  })

export const getStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateFromYYYYMMDD: v.string(),
      dateToYYYYMMDD: v.string(),
    }),
  })

export const getStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler = defineHandler({
  param: v.object({
    speciesTypeKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    dateFromYYYYMMDD: v.string(),
    dateToYYYYMMDD: v.string(),
  }),
})

export const getStatsTermAccIdFilterAccIdHandler = defineHandler({
  param: v.object({ accId: v.string(), filterAccId: v.string() }),
})

export const getStrainsAllHandler = defineHandler({})

export const getStrainsChrStartStopMapKeyHandler = defineHandler({
  param: v.object({
    chr: v.string(),
    start: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    stop: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    mapKey: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getStrainsRgdIdHandler = defineHandler({
  param: v.object({
    rgdId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})
