import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AnnotatedGeneRequestSchema = type({
  'accId?': 'string',
  'evidenceCodes?': 'string[]',
  'speciesTypeKeys?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
}).configure({ ref: 'AnnotatedGeneRequest' })

export type AnnotatedGeneRequest = typeof AnnotatedGeneRequestSchema.infer

export const AnnotationSchema = type({
  'annotatedObjectRgdId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'annotationExtension?': 'string',
  'aspect?': 'string',
  'createdBy?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'createdDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'dataSrc?': 'string',
  'evidence?': 'string',
  'geneProductFormId?': 'string',
  'key?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lastModifiedBy?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lastModifiedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'notes?': 'string',
  'objectName?': 'string',
  'objectSymbol?': 'string',
  'originalCreatedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'qualifier?': 'string',
  'refRgdId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'relativeTo?': 'string',
  'rgdObjectKey?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'speciesTypeKey?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'term?': 'string',
  'termAcc?': 'string',
  'withInfo?': 'string',
  'xrefSource?': 'string',
}).configure({ ref: 'Annotation' })

export type Annotation = typeof AnnotationSchema.infer

export const AnnotationRequestSchema = type({
  'evidenceCodes?': 'string[]',
  'ids?': 'string[]',
  'speciesTypeKeys?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  'termAcc?': 'string',
}).configure({ ref: 'AnnotationRequest' })

export type AnnotationRequest = typeof AnnotationRequestSchema.infer

export const ChromosomeSchema = type({
  'chromosome?': 'string',
  'contigCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'gapCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'gapLength?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'genbankId?': 'string',
  'mapKey?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ordinalNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'refseqId?': 'string',
  'seqLength?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Chromosome' })

export type Chromosome = typeof ChromosomeSchema.infer

export const EnrichmentGeneRequestSchema = type({
  'accId?': 'string',
  'geneSymbols?': 'string[]',
  'species?': 'string',
}).configure({ ref: 'EnrichmentGeneRequest' })

export type EnrichmentGeneRequest = typeof EnrichmentGeneRequestSchema.infer

export const EnrichmentRequestSchema = type({
  'aspect?': 'string',
  'genes?': 'string[]',
  'species?': 'string',
}).configure({ ref: 'EnrichmentRequest' })

export type EnrichmentRequest = typeof EnrichmentRequestSchema.infer

export const GeneSchema = type({
  'agrDescription?': 'string',
  'description?': 'string',
  'ensemblFullName?': 'string',
  'ensemblGeneSymbol?': 'string',
  'ensemblGeneType?': 'string',
  'geneSource?': 'string',
  'key?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'mergedDescription?': 'string',
  'name?': 'string',
  'ncbiAnnotStatus?': 'string',
  'nomenReviewDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'nomenSource?': 'string',
  'notes?': 'string',
  'refSeqStatus?': 'string',
  'rgdId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'soAccId?': 'string',
  'speciesTypeKey?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'symbol?': 'string',
  'type?': 'string',
  'variant?': 'boolean',
}).configure({ ref: 'Gene' })

export type Gene = typeof GeneSchema.infer

export const MapSchema = type({
  'dbsnpVersion?': 'string',
  'description?': 'string',
  'key?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'methodKey?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string',
  'notes?': 'string',
  'primaryRefAssembly?': 'boolean',
  'rank?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'refSeqAssemblyAcc?': 'string',
  'refSeqAssemblyName?': 'string',
  'rgdId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'source?': 'string',
  'speciesTypeKey?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ucscAssemblyId?': 'string',
  'unit?': 'string',
  'version?': 'string',
}).configure({ ref: 'Map' })

export type Map = typeof MapSchema.infer

export const MapPairSchema = type({ 'keyValue?': 'string', 'stringValue?': 'string' }).configure({
  ref: 'MapPair',
})

export type MapPair = typeof MapPairSchema.infer

export const MappedGeneSchema = type({
  'chromosome?': 'string',
  'gene?': GeneSchema,
  'mapKey?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'start?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'stop?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'strand?': 'string',
}).configure({ ref: 'MappedGene' })

export type MappedGene = typeof MappedGeneSchema.infer

export const MappedGenePositionSchema = type({
  'chromosome?': 'string',
  'mapKey?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'rgdId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'start?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'stop?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'strand?': 'string',
  'symbol?': 'string',
}).configure({ ref: 'MappedGenePosition' })

export type MappedGenePosition = typeof MappedGenePositionSchema.infer

export const QTLSchema = type({
  'chromosome?': 'string',
  'flank1RgdId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'flank2RgdId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'inheritanceType?': 'string',
  'key?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'linkageImage?': 'string',
  'lod?': 'number',
  'lodImage?': 'string',
  'mostSignificantCmoTerm?': 'string',
  'name?': 'string',
  'notes?': 'string',
  'peakOffset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'peakRgdId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pvalue?': 'number',
  'rgdId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sourceUrl?': 'string',
  'speciesTypeKey?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'symbol?': 'string',
  'variance?': 'number',
}).configure({ ref: 'QTL' })

export type QTL = typeof QTLSchema.infer

export const MappedQTLSchema = type({
  'chromosome?': 'string',
  'mapKey?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'qtl?': QTLSchema,
  'start?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'stop?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'strand?': 'string',
}).configure({ ref: 'MappedQTL' })

export type MappedQTL = typeof MappedQTLSchema.infer

export const SSLPSchema = type({
  'expectedSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'forwardSeq?': 'string',
  'key?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string',
  'notes?': 'string',
  'reverseSeq?': 'string',
  'rgdId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'speciesTypeKey?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sslpType?': 'string',
  'templateSeq?': 'string',
}).configure({ ref: 'SSLP' })

export type SSLP = typeof SSLPSchema.infer

export const MappedSSLPSchema = type({
  'chromosome?': 'string',
  'mapKey?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sslp?': SSLPSchema,
  'start?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'stop?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'strand?': 'string',
}).configure({ ref: 'MappedSSLP' })

export type MappedSSLP = typeof MappedSSLPSchema.infer

export const OrthologRequestSchema = type({
  'rgdIds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  'speciesTypeKeys?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
}).configure({ ref: 'OrthologRequest' })

export type OrthologRequest = typeof OrthologRequestSchema.infer

export const PathwayObjectSchema = type({
  'accId?': 'string',
  'id?': 'string',
  'objDesc?': 'string',
  'objName?': 'string',
  'typeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'typeName?': 'string',
  'url?': 'string',
  'xdb_key?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'PathwayObject' })

export type PathwayObject = typeof PathwayObjectSchema.infer

export const ReferenceSchema = type({
  'citation?': 'string',
  'doi?': 'string',
  'editors?': 'string',
  'issue?': 'string',
  'key?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'notes?': 'string',
  'pages?': 'string',
  'pubDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'pubStatus?': 'string',
  'publication?': 'string',
  'publisher?': 'string',
  'publisherCity?': 'string',
  'refAbstract?': 'string',
  'referenceType?': 'string',
  'rgdId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'speciesTypeKey?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string',
  'urlWebReference?': 'string',
  'volume?': 'string',
}).configure({ ref: 'Reference' })

export type Reference = typeof ReferenceSchema.infer

export const PathwaySchema = type({
  'description?': 'string',
  'hasAlteredPath?': 'string',
  'id?': 'string',
  'name?': 'string',
  'objectList?': type(PathwayObjectSchema).array(),
  'pathwayCategories?': 'string[]',
  'referenceList?': type(ReferenceSchema).array(),
}).configure({ ref: 'Pathway' })

export type Pathway = typeof PathwaySchema.infer

export const RGDIDListRequestSchema = type({
  'rgdIds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
}).configure({ ref: 'RGDIDListRequest' })

export type RGDIDListRequest = typeof RGDIDListRequestSchema.infer

export const StatusSchema = type({
  'cryopreservedEmbryo?': 'boolean',
  'cryopreservedSperm?': 'boolean',
  'cryorecovery?': 'boolean',
  'key?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'liveAnimals?': 'boolean',
  'statusDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'strainRgdId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Status' })

export type Status = typeof StatusSchema.infer

export const StrainSchema = type({
  'backgroundStrainRgdId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chrAltered?': 'string',
  'color?': 'string',
  'geneticStatus?': 'string',
  'genetics?': 'string',
  'imageUrl?': 'string',
  'inbredGen?': 'string',
  'key?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lastStatus?': 'string',
  'lastStatusObject?': StatusSchema,
  'modificationMethod?': 'string',
  'name?': 'string',
  'notes?': 'string',
  'origin?': 'string',
  'researchUse?': 'string',
  'rgdId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'source?': 'string',
  'speciesTypeKey?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'statusLog?': type(StatusSchema).array(),
  'strain?': 'string',
  'strainTypeName?': 'string',
  'substrain?': 'string',
  'symbol?': 'string',
}).configure({ ref: 'Strain' })

export type Strain = typeof StrainSchema.infer

export const TermXRefSchema = type({
  'key?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'termAcc?': 'string',
  'xrefDescription?': 'string',
  'xrefValue?': 'string',
}).configure({ ref: 'TermXRef' })

export type TermXRef = typeof TermXRefSchema.infer

export const TermSchema = type({
  'accId?': 'string',
  'comment?': 'string',
  'createdBy?': 'string',
  'creationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'definition?': 'string',
  'modificationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'obsolete?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ontologyId?': 'string',
  'term?': 'string',
  'xrefs?': type(TermXRefSchema).array(),
}).configure({ ref: 'Term' })

export type Term = typeof TermSchema.infer

export const RGDIDListRequestRequestBody = {
  content: { 'application/json': { schema: resolver(RGDIDListRequestSchema) } },
  description: 'data',
}
