import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AnnotatedGeneRequestSchema = v.pipe(
  v.partial(
    v.object({
      accId: v.string(),
      evidenceCodes: v.array(v.string()),
      speciesTypeKeys: v.array(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  ),
  v.metadata({ ref: 'AnnotatedGeneRequest' }),
)

export type AnnotatedGeneRequest = v.InferOutput<typeof AnnotatedGeneRequestSchema>

export const AnnotationSchema = v.pipe(
  v.partial(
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
      rgdObjectKey: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
  ),
  v.metadata({ ref: 'Annotation' }),
)

export type Annotation = v.InferOutput<typeof AnnotationSchema>

export const AnnotationRequestSchema = v.pipe(
  v.partial(
    v.object({
      evidenceCodes: v.array(v.string()),
      ids: v.array(v.string()),
      speciesTypeKeys: v.array(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      termAcc: v.string(),
    }),
  ),
  v.metadata({ ref: 'AnnotationRequest' }),
)

export type AnnotationRequest = v.InferOutput<typeof AnnotationRequestSchema>

export const ChromosomeSchema = v.pipe(
  v.partial(
    v.object({
      chromosome: v.string(),
      contigCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      gapCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      gapLength: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      genbankId: v.string(),
      mapKey: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ordinalNumber: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      refseqId: v.string(),
      seqLength: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'Chromosome' }),
)

export type Chromosome = v.InferOutput<typeof ChromosomeSchema>

export const EnrichmentGeneRequestSchema = v.pipe(
  v.partial(v.object({ accId: v.string(), geneSymbols: v.array(v.string()), species: v.string() })),
  v.metadata({ ref: 'EnrichmentGeneRequest' }),
)

export type EnrichmentGeneRequest = v.InferOutput<typeof EnrichmentGeneRequestSchema>

export const EnrichmentRequestSchema = v.pipe(
  v.partial(v.object({ aspect: v.string(), genes: v.array(v.string()), species: v.string() })),
  v.metadata({ ref: 'EnrichmentRequest' }),
)

export type EnrichmentRequest = v.InferOutput<typeof EnrichmentRequestSchema>

export const GeneSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Gene' }),
)

export type Gene = v.InferOutput<typeof GeneSchema>

export const MapSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Map' }),
)

export type Map = v.InferOutput<typeof MapSchema>

export const MapPairSchema = v.pipe(
  v.partial(v.object({ keyValue: v.string(), stringValue: v.string() })),
  v.metadata({ ref: 'MapPair' }),
)

export type MapPair = v.InferOutput<typeof MapPairSchema>

export const MappedGeneSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MappedGene' }),
)

export type MappedGene = v.InferOutput<typeof MappedGeneSchema>

export const MappedGenePositionSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MappedGenePosition' }),
)

export type MappedGenePosition = v.InferOutput<typeof MappedGenePositionSchema>

export const QTLSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'QTL' }),
)

export type QTL = v.InferOutput<typeof QTLSchema>

export const MappedQTLSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MappedQTL' }),
)

export type MappedQTL = v.InferOutput<typeof MappedQTLSchema>

export const SSLPSchema = v.pipe(
  v.partial(
    v.object({
      expectedSize: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
  ),
  v.metadata({ ref: 'SSLP' }),
)

export type SSLP = v.InferOutput<typeof SSLPSchema>

export const MappedSSLPSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MappedSSLP' }),
)

export type MappedSSLP = v.InferOutput<typeof MappedSSLPSchema>

export const OrthologRequestSchema = v.pipe(
  v.partial(
    v.object({
      rgdIds: v.array(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      speciesTypeKeys: v.array(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  ),
  v.metadata({ ref: 'OrthologRequest' }),
)

export type OrthologRequest = v.InferOutput<typeof OrthologRequestSchema>

export const PathwayObjectSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PathwayObject' }),
)

export type PathwayObject = v.InferOutput<typeof PathwayObjectSchema>

export const ReferenceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Reference' }),
)

export type Reference = v.InferOutput<typeof ReferenceSchema>

export const PathwaySchema = v.pipe(
  v.partial(
    v.object({
      description: v.string(),
      hasAlteredPath: v.string(),
      id: v.string(),
      name: v.string(),
      objectList: v.array(PathwayObjectSchema),
      pathwayCategories: v.array(v.string()),
      referenceList: v.array(ReferenceSchema),
    }),
  ),
  v.metadata({ ref: 'Pathway' }),
)

export type Pathway = v.InferOutput<typeof PathwaySchema>

export const RGDIDListRequestSchema = v.pipe(
  v.partial(
    v.object({
      rgdIds: v.array(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  ),
  v.metadata({ ref: 'RGDIDListRequest' }),
)

export type RGDIDListRequest = v.InferOutput<typeof RGDIDListRequestSchema>

export const StatusSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const StrainSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Strain' }),
)

export type Strain = v.InferOutput<typeof StrainSchema>

export const TermXRefSchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      termAcc: v.string(),
      xrefDescription: v.string(),
      xrefValue: v.string(),
    }),
  ),
  v.metadata({ ref: 'TermXRef' }),
)

export type TermXRef = v.InferOutput<typeof TermXRefSchema>

export const TermSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Term' }),
)

export type Term = v.InferOutput<typeof TermSchema>

export const RGDIDListRequestRequestBody = {
  content: { 'application/json': { schema: resolver(RGDIDListRequestSchema) } },
  description: 'data',
}
