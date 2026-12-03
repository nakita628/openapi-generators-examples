import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AnnotatedGeneRequestSchema = Schema.Struct({
  accId: Schema.optionalKey(Schema.String),
  evidenceCodes: Schema.optionalKey(Schema.Array(Schema.String)),
  speciesTypeKeys: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export type AnnotatedGeneRequest = Schema.Schema.Type<typeof AnnotatedGeneRequestSchema>

export const AnnotationSchema = Schema.Struct({
  annotatedObjectRgdId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  annotationExtension: Schema.optionalKey(Schema.String),
  aspect: Schema.optionalKey(Schema.String),
  createdBy: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  createdDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dataSrc: Schema.optionalKey(Schema.String),
  evidence: Schema.optionalKey(Schema.String),
  geneProductFormId: Schema.optionalKey(Schema.String),
  key: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  lastModifiedBy: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  lastModifiedDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  notes: Schema.optionalKey(Schema.String),
  objectName: Schema.optionalKey(Schema.String),
  objectSymbol: Schema.optionalKey(Schema.String),
  originalCreatedDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  qualifier: Schema.optionalKey(Schema.String),
  refRgdId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  relativeTo: Schema.optionalKey(Schema.String),
  rgdObjectKey: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  speciesTypeKey: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  term: Schema.optionalKey(Schema.String),
  termAcc: Schema.optionalKey(Schema.String),
  withInfo: Schema.optionalKey(Schema.String),
  xrefSource: Schema.optionalKey(Schema.String),
})

export type Annotation = Schema.Schema.Type<typeof AnnotationSchema>

export const AnnotationRequestSchema = Schema.Struct({
  evidenceCodes: Schema.optionalKey(Schema.Array(Schema.String)),
  ids: Schema.optionalKey(Schema.Array(Schema.String)),
  speciesTypeKeys: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
  termAcc: Schema.optionalKey(Schema.String),
})

export type AnnotationRequest = Schema.Schema.Type<typeof AnnotationRequestSchema>

export const ChromosomeSchema = Schema.Struct({
  chromosome: Schema.optionalKey(Schema.String),
  contigCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  gapCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  gapLength: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  genbankId: Schema.optionalKey(Schema.String),
  mapKey: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ordinalNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  refseqId: Schema.optionalKey(Schema.String),
  seqLength: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type Chromosome = Schema.Schema.Type<typeof ChromosomeSchema>

export const EnrichmentGeneRequestSchema = Schema.Struct({
  accId: Schema.optionalKey(Schema.String),
  geneSymbols: Schema.optionalKey(Schema.Array(Schema.String)),
  species: Schema.optionalKey(Schema.String),
})

export type EnrichmentGeneRequest = Schema.Schema.Type<typeof EnrichmentGeneRequestSchema>

export const EnrichmentRequestSchema = Schema.Struct({
  aspect: Schema.optionalKey(Schema.String),
  genes: Schema.optionalKey(Schema.Array(Schema.String)),
  species: Schema.optionalKey(Schema.String),
})

export type EnrichmentRequest = Schema.Schema.Type<typeof EnrichmentRequestSchema>

export const GeneSchema = Schema.Struct({
  agrDescription: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  ensemblFullName: Schema.optionalKey(Schema.String),
  ensemblGeneSymbol: Schema.optionalKey(Schema.String),
  ensemblGeneType: Schema.optionalKey(Schema.String),
  geneSource: Schema.optionalKey(Schema.String),
  key: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  mergedDescription: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  ncbiAnnotStatus: Schema.optionalKey(Schema.String),
  nomenReviewDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  nomenSource: Schema.optionalKey(Schema.String),
  notes: Schema.optionalKey(Schema.String),
  refSeqStatus: Schema.optionalKey(Schema.String),
  rgdId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  soAccId: Schema.optionalKey(Schema.String),
  speciesTypeKey: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  symbol: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  variant: Schema.optionalKey(Schema.Boolean),
})

export type Gene = Schema.Schema.Type<typeof GeneSchema>

export const MapSchema = Schema.Struct({
  dbsnpVersion: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  key: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  methodKey: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  name: Schema.optionalKey(Schema.String),
  notes: Schema.optionalKey(Schema.String),
  primaryRefAssembly: Schema.optionalKey(Schema.Boolean),
  rank: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  refSeqAssemblyAcc: Schema.optionalKey(Schema.String),
  refSeqAssemblyName: Schema.optionalKey(Schema.String),
  rgdId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  source: Schema.optionalKey(Schema.String),
  speciesTypeKey: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ucscAssemblyId: Schema.optionalKey(Schema.String),
  unit: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(Schema.String),
})

export type Map = Schema.Schema.Type<typeof MapSchema>

export const MapPairSchema = Schema.Struct({
  keyValue: Schema.optionalKey(Schema.String),
  stringValue: Schema.optionalKey(Schema.String),
})

export type MapPair = Schema.Schema.Type<typeof MapPairSchema>

export const MappedGeneSchema = Schema.Struct({
  chromosome: Schema.optionalKey(Schema.String),
  gene: Schema.optionalKey(GeneSchema),
  mapKey: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  start: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  stop: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  strand: Schema.optionalKey(Schema.String),
})

export type MappedGene = Schema.Schema.Type<typeof MappedGeneSchema>

export const MappedGenePositionSchema = Schema.Struct({
  chromosome: Schema.optionalKey(Schema.String),
  mapKey: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  rgdId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  start: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  stop: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  strand: Schema.optionalKey(Schema.String),
  symbol: Schema.optionalKey(Schema.String),
})

export type MappedGenePosition = Schema.Schema.Type<typeof MappedGenePositionSchema>

export const QTLSchema = Schema.Struct({
  chromosome: Schema.optionalKey(Schema.String),
  flank1RgdId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  flank2RgdId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  inheritanceType: Schema.optionalKey(Schema.String),
  key: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  linkageImage: Schema.optionalKey(Schema.String),
  lod: Schema.optionalKey(Schema.Number),
  lodImage: Schema.optionalKey(Schema.String),
  mostSignificantCmoTerm: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  notes: Schema.optionalKey(Schema.String),
  peakOffset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  peakRgdId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  pvalue: Schema.optionalKey(Schema.Number),
  rgdId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  sourceUrl: Schema.optionalKey(Schema.String),
  speciesTypeKey: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  symbol: Schema.optionalKey(Schema.String),
  variance: Schema.optionalKey(Schema.Number),
})

export type QTL = Schema.Schema.Type<typeof QTLSchema>

export const MappedQTLSchema = Schema.Struct({
  chromosome: Schema.optionalKey(Schema.String),
  mapKey: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  qtl: Schema.optionalKey(QTLSchema),
  start: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  stop: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  strand: Schema.optionalKey(Schema.String),
})

export type MappedQTL = Schema.Schema.Type<typeof MappedQTLSchema>

export const SSLPSchema = Schema.Struct({
  expectedSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  forwardSeq: Schema.optionalKey(Schema.String),
  key: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  name: Schema.optionalKey(Schema.String),
  notes: Schema.optionalKey(Schema.String),
  reverseSeq: Schema.optionalKey(Schema.String),
  rgdId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  speciesTypeKey: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  sslpType: Schema.optionalKey(Schema.String),
  templateSeq: Schema.optionalKey(Schema.String),
})

export type SSLP = Schema.Schema.Type<typeof SSLPSchema>

export const MappedSSLPSchema = Schema.Struct({
  chromosome: Schema.optionalKey(Schema.String),
  mapKey: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  sslp: Schema.optionalKey(SSLPSchema),
  start: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  stop: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  strand: Schema.optionalKey(Schema.String),
})

export type MappedSSLP = Schema.Schema.Type<typeof MappedSSLPSchema>

export const OrthologRequestSchema = Schema.Struct({
  rgdIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
  speciesTypeKeys: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export type OrthologRequest = Schema.Schema.Type<typeof OrthologRequestSchema>

export const PathwayObjectSchema = Schema.Struct({
  accId: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  objDesc: Schema.optionalKey(Schema.String),
  objName: Schema.optionalKey(Schema.String),
  typeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  typeName: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  xdb_key: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type PathwayObject = Schema.Schema.Type<typeof PathwayObjectSchema>

export const ReferenceSchema = Schema.Struct({
  citation: Schema.optionalKey(Schema.String),
  doi: Schema.optionalKey(Schema.String),
  editors: Schema.optionalKey(Schema.String),
  issue: Schema.optionalKey(Schema.String),
  key: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  notes: Schema.optionalKey(Schema.String),
  pages: Schema.optionalKey(Schema.String),
  pubDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  pubStatus: Schema.optionalKey(Schema.String),
  publication: Schema.optionalKey(Schema.String),
  publisher: Schema.optionalKey(Schema.String),
  publisherCity: Schema.optionalKey(Schema.String),
  refAbstract: Schema.optionalKey(Schema.String),
  referenceType: Schema.optionalKey(Schema.String),
  rgdId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  speciesTypeKey: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  title: Schema.optionalKey(Schema.String),
  urlWebReference: Schema.optionalKey(Schema.String),
  volume: Schema.optionalKey(Schema.String),
})

export type Reference = Schema.Schema.Type<typeof ReferenceSchema>

export const PathwaySchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  hasAlteredPath: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  objectList: Schema.optionalKey(Schema.Array(PathwayObjectSchema)),
  pathwayCategories: Schema.optionalKey(Schema.Array(Schema.String)),
  referenceList: Schema.optionalKey(Schema.Array(ReferenceSchema)),
})

export type Pathway = Schema.Schema.Type<typeof PathwaySchema>

export const RGDIDListRequestSchema = Schema.Struct({
  rgdIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export type RGDIDListRequest = Schema.Schema.Type<typeof RGDIDListRequestSchema>

export const StatusSchema = Schema.Struct({
  cryopreservedEmbryo: Schema.optionalKey(Schema.Boolean),
  cryopreservedSperm: Schema.optionalKey(Schema.Boolean),
  cryorecovery: Schema.optionalKey(Schema.Boolean),
  key: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  liveAnimals: Schema.optionalKey(Schema.Boolean),
  statusDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  strainRgdId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const StrainSchema = Schema.Struct({
  backgroundStrainRgdId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  chrAltered: Schema.optionalKey(Schema.String),
  color: Schema.optionalKey(Schema.String),
  geneticStatus: Schema.optionalKey(Schema.String),
  genetics: Schema.optionalKey(Schema.String),
  imageUrl: Schema.optionalKey(Schema.String),
  inbredGen: Schema.optionalKey(Schema.String),
  key: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  lastStatus: Schema.optionalKey(Schema.String),
  lastStatusObject: Schema.optionalKey(StatusSchema),
  modificationMethod: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  notes: Schema.optionalKey(Schema.String),
  origin: Schema.optionalKey(Schema.String),
  researchUse: Schema.optionalKey(Schema.String),
  rgdId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  source: Schema.optionalKey(Schema.String),
  speciesTypeKey: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  statusLog: Schema.optionalKey(Schema.Array(StatusSchema)),
  strain: Schema.optionalKey(Schema.String),
  strainTypeName: Schema.optionalKey(Schema.String),
  substrain: Schema.optionalKey(Schema.String),
  symbol: Schema.optionalKey(Schema.String),
})

export type Strain = Schema.Schema.Type<typeof StrainSchema>

export const TermXRefSchema = Schema.Struct({
  key: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  termAcc: Schema.optionalKey(Schema.String),
  xrefDescription: Schema.optionalKey(Schema.String),
  xrefValue: Schema.optionalKey(Schema.String),
})

export type TermXRef = Schema.Schema.Type<typeof TermXRefSchema>

export const TermSchema = Schema.Struct({
  accId: Schema.optionalKey(Schema.String),
  comment: Schema.optionalKey(Schema.String),
  createdBy: Schema.optionalKey(Schema.String),
  creationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  definition: Schema.optionalKey(Schema.String),
  modificationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  obsolete: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ontologyId: Schema.optionalKey(Schema.String),
  term: Schema.optionalKey(Schema.String),
  xrefs: Schema.optionalKey(Schema.Array(TermXRefSchema)),
})

export type Term = Schema.Schema.Type<typeof TermSchema>

export const RGDIDListRequestRequestBody = {
  content: { 'application/json': { schema: RGDIDListRequestSchema } },
  description: 'data',
}

export const getAgrAffectedGenomicModelsTaxonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taxonId: Schema.String })),
})

export const getAgrAllelesTaxonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taxonId: Schema.String })),
})

export const getAgrExpressionTaxonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taxonId: Schema.String })),
})

export const getAgrPhenotypesTaxonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taxonId: Schema.String })),
})

export const getAgrVariantsTaxonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taxonId: Schema.String })),
})

export const getAgrTaxonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taxonId: Schema.String })),
})

export const postAnnotationsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AnnotationRequestSchema),
})

export const getAnnotationsAccIdRgdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rgdId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getAnnotationsCountAccIdIncludeChildrenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accId: Schema.String,
      includeChildren: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
    }),
  ),
})

export const getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accId: Schema.String,
      speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      includeChildren: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
    }),
  ),
})

export const getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectTypeHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accId: Schema.String,
        speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        includeChildren: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
        objectType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      }),
    ),
  },
)

export const getAnnotationsReferenceRefRgdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      refRgdId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getAnnotationsRgdIdRgdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rgdId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getAnnotationsRgdIdRgdIdOntologyPrefixHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rgdId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      ontologyPrefix: Schema.String,
    }),
  ),
})

export const getAnnotationsAccIdRgdIdHandler2 = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accId: Schema.String,
      rgdId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getAnnotationsAccIdSpeciesTypeKeyIncludeChildrenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accId: Schema.String,
      speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      includeChildren: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
    }),
  ),
})

export const postEnrichmentAnnotatedGenesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EnrichmentGeneRequestSchema),
})

export const postEnrichmentDataHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EnrichmentRequestSchema),
})

export const getGenesAffyIdAffyIdSpeciesTypeKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      affyId: Schema.String,
      speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getGenesAliasAliasSymbolSpeciesTypeKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      aliasSymbol: Schema.String,
      speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getGenesAlleleRgdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rgdId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const postGenesAnnotationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AnnotatedGeneRequestSchema),
})

export const getGenesAnnotationAccIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accId: Schema.String })),
})

export const getGenesAnnotationAccIdSpeciesTypeKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accId: Schema.String,
      speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getGenesKeywordKeywordSpeciesTypeKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      keyword: Schema.String,
      speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getGenesMapMapKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      mapKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getGenesMappedChrStartStopMapKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      chr: Schema.String,
      start: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      stop: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      mapKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const postGenesOrthologsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OrthologRequestSchema),
})

export const getGenesOrthologsRgdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rgdId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getGenesRegionChrStartStopMapKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      chr: Schema.String,
      start: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      stop: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      mapKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getGenesSpeciesSpeciesTypeKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getGenesChrStartStopMapKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      chr: Schema.String,
      start: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      stop: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      mapKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getGenesRgdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rgdId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getGenesSymbolSpeciesTypeKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      symbol: Schema.String,
      speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getLookupGeneTypesHandler = defineHandler({})

export const postLookupIdMapEnsemblGeneHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RGDIDListRequestSchema),
})

export const getLookupIdMapEnsemblGeneRgdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rgdId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const postLookupIdMapEnsemblProteinHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RGDIDListRequestSchema),
})

export const getLookupIdMapEnsemblProteinRgdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rgdId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const postLookupIdMapEnsemblTranscriptHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RGDIDListRequestSchema),
})

export const getLookupIdMapEnsemblTranscriptRgdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rgdId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const postLookupIdMapGTExHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RGDIDListRequestSchema),
})

export const getLookupIdMapGTExRgdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rgdId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const postLookupIdMapGenBankNucleotideHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RGDIDListRequestSchema),
})

export const getLookupIdMapGenBankNucleotideRgdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rgdId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const postLookupIdMapGenBankProteinHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RGDIDListRequestSchema),
})

export const getLookupIdMapGenBankProteinRgdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rgdId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const postLookupIdMapHGNCHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RGDIDListRequestSchema),
})

export const getLookupIdMapHGNCRgdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rgdId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const postLookupIdMapMGIHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RGDIDListRequestSchema),
})

export const getLookupIdMapMGIRgdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rgdId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const postLookupIdMapNCBIGeneHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RGDIDListRequestSchema),
})

export const getLookupIdMapNCBIGeneRgdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rgdId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const postLookupIdMapUniProtHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RGDIDListRequestSchema),
})

export const getLookupIdMapUniProtRgdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rgdId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getLookupMapsSpeciesTypeKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getLookupSpeciesTypeKeysHandler = defineHandler({})

export const getLookupStandardUnitAccIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accId: Schema.String })),
})

export const getMapsChrChromosomeMapKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      chromosome: Schema.String,
      mapKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getMapsChrMapKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      mapKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getMapsSpeciesTypeKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getOntologyOntAccIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accId: Schema.String })),
})

export const getOntologyTermAccId1AccId2Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accId1: Schema.String, accId2: Schema.String })),
})

export const getOntologyTermAccIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accId: Schema.String })),
})

export const getPathwaysDiagramsSearchSearchStringHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ searchString: Schema.String })),
})

export const getPathwaysDiagramsForCategoryCategoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ category: Schema.String })),
})

export const getPhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermStringHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      refRgdId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      termString: Schema.String,
    }),
  ),
})

export const getPhenotypePhenominerChartSpeciesTypeKeyTermStringHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      termString: Schema.String,
    }),
  ),
})

export const getQtlsMappedChrStartStopMapKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      chr: Schema.String,
      start: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      stop: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      mapKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getQtlsChrStartStopMapKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      chr: Schema.String,
      start: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      stop: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      mapKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getQtlsRgdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rgdId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getSslpsMappedChrStartStopMapKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      chr: Schema.String,
      start: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      stop: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      mapKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      dateYYYYMMDD: Schema.String,
    }),
  ),
})

export const getStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      dateYYYYMMDD: Schema.String,
    }),
  ),
})

export const getStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      dateYYYYMMDD: Schema.String,
    }),
  ),
})

export const getStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      dateYYYYMMDD: Schema.String,
    }),
  ),
})

export const getStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      dateYYYYMMDD: Schema.String,
    }),
  ),
})

export const getStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      objectKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      dateYYYYMMDD: Schema.String,
    }),
  ),
})

export const getStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      dateYYYYMMDD: Schema.String,
    }),
  ),
})

export const getStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      dateYYYYMMDD: Schema.String,
    }),
  ),
})

export const getStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      dateYYYYMMDD: Schema.String,
    }),
  ),
})

export const getStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      dateYYYYMMDD: Schema.String,
    }),
  ),
})

export const getStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      dateYYYYMMDD: Schema.String,
    }),
  ),
})

export const getStatsCountXdbSpeciesTypeKeyDateYYYYMMDDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      dateYYYYMMDD: Schema.String,
    }),
  ),
})

export const getStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        dateFromYYYYMMDD: Schema.String,
        dateToYYYYMMDD: Schema.String,
      }),
    ),
  })

export const getStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        dateFromYYYYMMDD: Schema.String,
        dateToYYYYMMDD: Schema.String,
      }),
    ),
  })

export const getStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        dateFromYYYYMMDD: Schema.String,
        dateToYYYYMMDD: Schema.String,
      }),
    ),
  })

export const getStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        dateFromYYYYMMDD: Schema.String,
        dateToYYYYMMDD: Schema.String,
      }),
    ),
  })

export const getStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        dateFromYYYYMMDD: Schema.String,
        dateToYYYYMMDD: Schema.String,
      }),
    ),
  })

export const getStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        objectKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        dateFromYYYYMMDD: Schema.String,
        dateToYYYYMMDD: Schema.String,
      }),
    ),
  })

export const getStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        dateFromYYYYMMDD: Schema.String,
        dateToYYYYMMDD: Schema.String,
      }),
    ),
  })

export const getStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        dateFromYYYYMMDD: Schema.String,
        dateToYYYYMMDD: Schema.String,
      }),
    ),
  })

export const getStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        dateFromYYYYMMDD: Schema.String,
        dateToYYYYMMDD: Schema.String,
      }),
    ),
  })

export const getStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        dateFromYYYYMMDD: Schema.String,
        dateToYYYYMMDD: Schema.String,
      }),
    ),
  })

export const getStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        dateFromYYYYMMDD: Schema.String,
        dateToYYYYMMDD: Schema.String,
      }),
    ),
  })

export const getStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      dateFromYYYYMMDD: Schema.String,
      dateToYYYYMMDD: Schema.String,
    }),
  ),
})

export const getStatsTermAccIdFilterAccIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accId: Schema.String, filterAccId: Schema.String }),
  ),
})

export const getStrainsAllHandler = defineHandler({})

export const getStrainsChrStartStopMapKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      chr: Schema.String,
      start: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      stop: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      mapKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getStrainsRgdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rgdId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})
