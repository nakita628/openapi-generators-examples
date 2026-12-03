import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AnnotatedGeneRequestSchema = type({
  'accId?': 'string',
  'evidenceCodes?': 'string[]',
  'speciesTypeKeys?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
})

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
})

export type Annotation = typeof AnnotationSchema.infer

export const AnnotationRequestSchema = type({
  'evidenceCodes?': 'string[]',
  'ids?': 'string[]',
  'speciesTypeKeys?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  'termAcc?': 'string',
})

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
})

export type Chromosome = typeof ChromosomeSchema.infer

export const EnrichmentGeneRequestSchema = type({
  'accId?': 'string',
  'geneSymbols?': 'string[]',
  'species?': 'string',
})

export type EnrichmentGeneRequest = typeof EnrichmentGeneRequestSchema.infer

export const EnrichmentRequestSchema = type({
  'aspect?': 'string',
  'genes?': 'string[]',
  'species?': 'string',
})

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
})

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
})

export type Map = typeof MapSchema.infer

export const MapPairSchema = type({ 'keyValue?': 'string', 'stringValue?': 'string' })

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
})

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
})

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
})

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
})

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
})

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
})

export type MappedSSLP = typeof MappedSSLPSchema.infer

export const OrthologRequestSchema = type({
  'rgdIds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  'speciesTypeKeys?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
})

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
})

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
})

export type Reference = typeof ReferenceSchema.infer

export const PathwaySchema = type({
  'description?': 'string',
  'hasAlteredPath?': 'string',
  'id?': 'string',
  'name?': 'string',
  'objectList?': type(PathwayObjectSchema).array(),
  'pathwayCategories?': 'string[]',
  'referenceList?': type(ReferenceSchema).array(),
})

export type Pathway = typeof PathwaySchema.infer

export const RGDIDListRequestSchema = type({
  'rgdIds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
})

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
})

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
})

export type Strain = typeof StrainSchema.infer

export const TermXRefSchema = type({
  'key?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'termAcc?': 'string',
  'xrefDescription?': 'string',
  'xrefValue?': 'string',
})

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
})

export type Term = typeof TermSchema.infer

export const RGDIDListRequestRequestBody = {
  content: { 'application/json': { schema: RGDIDListRequestSchema } },
  description: 'data',
}

export const getAgrAffectedGenomicModelsTaxonIdHandler = defineHandler({
  param: { '~standard': type({ taxonId: 'string' })['~standard'] },
})

export const getAgrAllelesTaxonIdHandler = defineHandler({
  param: { '~standard': type({ taxonId: 'string' })['~standard'] },
})

export const getAgrExpressionTaxonIdHandler = defineHandler({
  param: { '~standard': type({ taxonId: 'string' })['~standard'] },
})

export const getAgrPhenotypesTaxonIdHandler = defineHandler({
  param: { '~standard': type({ taxonId: 'string' })['~standard'] },
})

export const getAgrVariantsTaxonIdHandler = defineHandler({
  param: { '~standard': type({ taxonId: 'string' })['~standard'] },
})

export const getAgrTaxonIdHandler = defineHandler({
  param: { '~standard': type({ taxonId: 'string' })['~standard'] },
})

export const postAnnotationsIndexHandler = defineHandler({
  json: { '~standard': AnnotationRequestSchema['~standard'] },
})

export const getAnnotationsAccIdRgdIdHandler = defineHandler({
  param: {
    '~standard': type({
      rgdId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getAnnotationsCountAccIdIncludeChildrenHandler = defineHandler({
  param: {
    '~standard': type({
      accId: 'string',
      includeChildren: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenHandler = defineHandler({
  param: {
    '~standard': type({
      accId: 'string',
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      includeChildren: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectTypeHandler = defineHandler(
  {
    param: {
      '~standard': type({
        accId: 'string',
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        includeChildren: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        objectType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
  },
)

export const getAnnotationsReferenceRefRgdIdHandler = defineHandler({
  param: {
    '~standard': type({
      refRgdId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getAnnotationsRgdIdRgdIdHandler = defineHandler({
  param: {
    '~standard': type({
      rgdId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getAnnotationsRgdIdRgdIdOntologyPrefixHandler = defineHandler({
  param: {
    '~standard': type({
      rgdId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      ontologyPrefix: 'string',
    })['~standard'],
  },
})

export const getAnnotationsAccIdRgdIdHandler2 = defineHandler({
  param: {
    '~standard': type({
      accId: 'string',
      rgdId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getAnnotationsAccIdSpeciesTypeKeyIncludeChildrenHandler = defineHandler({
  param: {
    '~standard': type({
      accId: 'string',
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      includeChildren: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postEnrichmentAnnotatedGenesHandler = defineHandler({
  json: { '~standard': EnrichmentGeneRequestSchema['~standard'] },
})

export const postEnrichmentDataHandler = defineHandler({
  json: { '~standard': EnrichmentRequestSchema['~standard'] },
})

export const getGenesAffyIdAffyIdSpeciesTypeKeyHandler = defineHandler({
  param: {
    '~standard': type({
      affyId: 'string',
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getGenesAliasAliasSymbolSpeciesTypeKeyHandler = defineHandler({
  param: {
    '~standard': type({
      aliasSymbol: 'string',
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getGenesAlleleRgdIdHandler = defineHandler({
  param: {
    '~standard': type({
      rgdId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postGenesAnnotationHandler = defineHandler({
  json: { '~standard': AnnotatedGeneRequestSchema['~standard'] },
})

export const getGenesAnnotationAccIdHandler = defineHandler({
  param: { '~standard': type({ accId: 'string' })['~standard'] },
})

export const getGenesAnnotationAccIdSpeciesTypeKeyHandler = defineHandler({
  param: {
    '~standard': type({
      accId: 'string',
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getGenesKeywordKeywordSpeciesTypeKeyHandler = defineHandler({
  param: {
    '~standard': type({
      keyword: 'string',
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getGenesMapMapKeyHandler = defineHandler({
  param: {
    '~standard': type({
      mapKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getGenesMappedChrStartStopMapKeyHandler = defineHandler({
  param: {
    '~standard': type({
      chr: 'string',
      start: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      stop: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      mapKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postGenesOrthologsHandler = defineHandler({
  json: { '~standard': OrthologRequestSchema['~standard'] },
})

export const getGenesOrthologsRgdIdHandler = defineHandler({
  param: {
    '~standard': type({
      rgdId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getGenesRegionChrStartStopMapKeyHandler = defineHandler({
  param: {
    '~standard': type({
      chr: 'string',
      start: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      stop: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      mapKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getGenesSpeciesSpeciesTypeKeyHandler = defineHandler({
  param: {
    '~standard': type({
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getGenesChrStartStopMapKeyHandler = defineHandler({
  param: {
    '~standard': type({
      chr: 'string',
      start: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      stop: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      mapKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getGenesRgdIdHandler = defineHandler({
  param: {
    '~standard': type({
      rgdId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getGenesSymbolSpeciesTypeKeyHandler = defineHandler({
  param: {
    '~standard': type({
      symbol: 'string',
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getLookupGeneTypesHandler = defineHandler({})

export const postLookupIdMapEnsemblGeneHandler = defineHandler({
  json: { '~standard': RGDIDListRequestSchema['~standard'] },
})

export const getLookupIdMapEnsemblGeneRgdIdHandler = defineHandler({
  param: {
    '~standard': type({
      rgdId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postLookupIdMapEnsemblProteinHandler = defineHandler({
  json: { '~standard': RGDIDListRequestSchema['~standard'] },
})

export const getLookupIdMapEnsemblProteinRgdIdHandler = defineHandler({
  param: {
    '~standard': type({
      rgdId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postLookupIdMapEnsemblTranscriptHandler = defineHandler({
  json: { '~standard': RGDIDListRequestSchema['~standard'] },
})

export const getLookupIdMapEnsemblTranscriptRgdIdHandler = defineHandler({
  param: {
    '~standard': type({
      rgdId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postLookupIdMapGTExHandler = defineHandler({
  json: { '~standard': RGDIDListRequestSchema['~standard'] },
})

export const getLookupIdMapGTExRgdIdHandler = defineHandler({
  param: {
    '~standard': type({
      rgdId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postLookupIdMapGenBankNucleotideHandler = defineHandler({
  json: { '~standard': RGDIDListRequestSchema['~standard'] },
})

export const getLookupIdMapGenBankNucleotideRgdIdHandler = defineHandler({
  param: {
    '~standard': type({
      rgdId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postLookupIdMapGenBankProteinHandler = defineHandler({
  json: { '~standard': RGDIDListRequestSchema['~standard'] },
})

export const getLookupIdMapGenBankProteinRgdIdHandler = defineHandler({
  param: {
    '~standard': type({
      rgdId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postLookupIdMapHGNCHandler = defineHandler({
  json: { '~standard': RGDIDListRequestSchema['~standard'] },
})

export const getLookupIdMapHGNCRgdIdHandler = defineHandler({
  param: {
    '~standard': type({
      rgdId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postLookupIdMapMGIHandler = defineHandler({
  json: { '~standard': RGDIDListRequestSchema['~standard'] },
})

export const getLookupIdMapMGIRgdIdHandler = defineHandler({
  param: {
    '~standard': type({
      rgdId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postLookupIdMapNCBIGeneHandler = defineHandler({
  json: { '~standard': RGDIDListRequestSchema['~standard'] },
})

export const getLookupIdMapNCBIGeneRgdIdHandler = defineHandler({
  param: {
    '~standard': type({
      rgdId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postLookupIdMapUniProtHandler = defineHandler({
  json: { '~standard': RGDIDListRequestSchema['~standard'] },
})

export const getLookupIdMapUniProtRgdIdHandler = defineHandler({
  param: {
    '~standard': type({
      rgdId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getLookupMapsSpeciesTypeKeyHandler = defineHandler({
  param: {
    '~standard': type({
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getLookupSpeciesTypeKeysHandler = defineHandler({})

export const getLookupStandardUnitAccIdHandler = defineHandler({
  param: { '~standard': type({ accId: 'string' })['~standard'] },
})

export const getMapsChrChromosomeMapKeyHandler = defineHandler({
  param: {
    '~standard': type({
      chromosome: 'string',
      mapKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getMapsChrMapKeyHandler = defineHandler({
  param: {
    '~standard': type({
      mapKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getMapsSpeciesTypeKeyHandler = defineHandler({
  param: {
    '~standard': type({
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getOntologyOntAccIdHandler = defineHandler({
  param: { '~standard': type({ accId: 'string' })['~standard'] },
})

export const getOntologyTermAccId1AccId2Handler = defineHandler({
  param: { '~standard': type({ accId1: 'string', accId2: 'string' })['~standard'] },
})

export const getOntologyTermAccIdHandler = defineHandler({
  param: { '~standard': type({ accId: 'string' })['~standard'] },
})

export const getPathwaysDiagramsSearchSearchStringHandler = defineHandler({
  param: { '~standard': type({ searchString: 'string' })['~standard'] },
})

export const getPathwaysDiagramsForCategoryCategoryHandler = defineHandler({
  param: { '~standard': type({ category: 'string' })['~standard'] },
})

export const getPhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermStringHandler = defineHandler({
  param: {
    '~standard': type({
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      refRgdId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      termString: 'string',
    })['~standard'],
  },
})

export const getPhenotypePhenominerChartSpeciesTypeKeyTermStringHandler = defineHandler({
  param: {
    '~standard': type({
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      termString: 'string',
    })['~standard'],
  },
})

export const getQtlsMappedChrStartStopMapKeyHandler = defineHandler({
  param: {
    '~standard': type({
      chr: 'string',
      start: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      stop: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      mapKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getQtlsChrStartStopMapKeyHandler = defineHandler({
  param: {
    '~standard': type({
      chr: 'string',
      start: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      stop: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      mapKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getQtlsRgdIdHandler = defineHandler({
  param: {
    '~standard': type({
      rgdId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getSslpsMappedChrStartStopMapKeyHandler = defineHandler({
  param: {
    '~standard': type({
      chr: 'string',
      start: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      stop: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      mapKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: {
    '~standard': type({
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      dateYYYYMMDD: 'string',
    })['~standard'],
  },
})

export const getStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: {
    '~standard': type({
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      dateYYYYMMDD: 'string',
    })['~standard'],
  },
})

export const getStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: {
    '~standard': type({
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      dateYYYYMMDD: 'string',
    })['~standard'],
  },
})

export const getStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: {
    '~standard': type({
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      dateYYYYMMDD: 'string',
    })['~standard'],
  },
})

export const getStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: {
    '~standard': type({
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      dateYYYYMMDD: 'string',
    })['~standard'],
  },
})

export const getStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDDHandler = defineHandler({
  param: {
    '~standard': type({
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      objectKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      dateYYYYMMDD: 'string',
    })['~standard'],
  },
})

export const getStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: {
    '~standard': type({
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      dateYYYYMMDD: 'string',
    })['~standard'],
  },
})

export const getStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: {
    '~standard': type({
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      dateYYYYMMDD: 'string',
    })['~standard'],
  },
})

export const getStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: {
    '~standard': type({
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      dateYYYYMMDD: 'string',
    })['~standard'],
  },
})

export const getStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: {
    '~standard': type({
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      dateYYYYMMDD: 'string',
    })['~standard'],
  },
})

export const getStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: {
    '~standard': type({
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      dateYYYYMMDD: 'string',
    })['~standard'],
  },
})

export const getStatsCountXdbSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: {
    '~standard': type({
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      dateYYYYMMDD: 'string',
    })['~standard'],
  },
})

export const getStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: {
      '~standard': type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateFromYYYYMMDD: 'string',
        dateToYYYYMMDD: 'string',
      })['~standard'],
    },
  })

export const getStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: {
      '~standard': type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateFromYYYYMMDD: 'string',
        dateToYYYYMMDD: 'string',
      })['~standard'],
    },
  })

export const getStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: {
      '~standard': type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateFromYYYYMMDD: 'string',
        dateToYYYYMMDD: 'string',
      })['~standard'],
    },
  })

export const getStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: {
      '~standard': type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateFromYYYYMMDD: 'string',
        dateToYYYYMMDD: 'string',
      })['~standard'],
    },
  })

export const getStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: {
      '~standard': type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateFromYYYYMMDD: 'string',
        dateToYYYYMMDD: 'string',
      })['~standard'],
    },
  })

export const getStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: {
      '~standard': type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        objectKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateFromYYYYMMDD: 'string',
        dateToYYYYMMDD: 'string',
      })['~standard'],
    },
  })

export const getStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: {
      '~standard': type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateFromYYYYMMDD: 'string',
        dateToYYYYMMDD: 'string',
      })['~standard'],
    },
  })

export const getStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: {
      '~standard': type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateFromYYYYMMDD: 'string',
        dateToYYYYMMDD: 'string',
      })['~standard'],
    },
  })

export const getStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: {
      '~standard': type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateFromYYYYMMDD: 'string',
        dateToYYYYMMDD: 'string',
      })['~standard'],
    },
  })

export const getStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: {
      '~standard': type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateFromYYYYMMDD: 'string',
        dateToYYYYMMDD: 'string',
      })['~standard'],
    },
  })

export const getStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: {
      '~standard': type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateFromYYYYMMDD: 'string',
        dateToYYYYMMDD: 'string',
      })['~standard'],
    },
  })

export const getStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler = defineHandler({
  param: {
    '~standard': type({
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      dateFromYYYYMMDD: 'string',
      dateToYYYYMMDD: 'string',
    })['~standard'],
  },
})

export const getStatsTermAccIdFilterAccIdHandler = defineHandler({
  param: { '~standard': type({ accId: 'string', filterAccId: 'string' })['~standard'] },
})

export const getStrainsAllHandler = defineHandler({})

export const getStrainsChrStartStopMapKeyHandler = defineHandler({
  param: {
    '~standard': type({
      chr: 'string',
      start: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      stop: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      mapKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getStrainsRgdIdHandler = defineHandler({
  param: {
    '~standard': type({
      rgdId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})
