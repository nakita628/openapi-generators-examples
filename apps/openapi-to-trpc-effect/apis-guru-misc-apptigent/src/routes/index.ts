import { initTRPC } from '@trpc/server'
import { AddToCollectionRouter } from './add-to-collection'
import { CSVtoJSONRouter } from './cs-vto-json'
import { CalculateAbsoluteRouter } from './calculate-absolute'
import { CalculateAdditionRouter } from './calculate-addition'
import { CalculateAverageRouter } from './calculate-average'
import { CalculateCosineRouter } from './calculate-cosine'
import { CalculateDivisionRouter } from './calculate-division'
import { CalculateLogarithmRouter } from './calculate-logarithm'
import { CalculateMedianRouter } from './calculate-median'
import { CalculateMinMaxRouter } from './calculate-min-max'
import { CalculateModuloRouter } from './calculate-modulo'
import { CalculateMultiplicationRouter } from './calculate-multiplication'
import { CalculateNthRootRouter } from './calculate-nth-root'
import { CalculatePowerRouter } from './calculate-power'
import { CalculateSineRouter } from './calculate-sine'
import { CalculateSquareRootRouter } from './calculate-square-root'
import { CalculateSubtractionRouter } from './calculate-subtraction'
import { CalculateSumRouter } from './calculate-sum'
import { CalculateTangentRouter } from './calculate-tangent'
import { CalculateVarianceRouter } from './calculate-variance'
import { CollectionContainsNumberRouter } from './collection-contains-number'
import { CollectionContainsStringRouter } from './collection-contains-string'
import { CollectionEndsWithStringRouter } from './collection-ends-with-string'
import { CollectionStartsWithStringRouter } from './collection-starts-with-string'
import { CollectionToJSONRouter } from './collection-to-json'
import { CollectionToXMLRouter } from './collection-to-xml'
import { CompareStringsRouter } from './compare-strings'
import { ContainsStringRouter } from './contains-string'
import { ConvertAngleRouter } from './convert-angle'
import { ConvertAreaRouter } from './convert-area'
import { ConvertCaseRouter } from './convert-case'
import { ConvertCurrencyRouter } from './convert-currency'
import { ConvertDistanceRouter } from './convert-distance'
import { ConvertDurationRouter } from './convert-duration'
import { ConvertEnergyRouter } from './convert-energy'
import { ConvertImageRouter } from './convert-image'
import { ConvertPowerRouter } from './convert-power'
import { ConvertSpeedRouter } from './convert-speed'
import { ConvertTemperatureRouter } from './convert-temperature'
import { ConvertVolumeRouter } from './convert-volume'
import { ConvertWeightRouter } from './convert-weight'
import { CountCollectionRouter } from './count-collection'
import { CropImageRouter } from './crop-image'
import { DateTimeDifferenceRouter } from './date-time-difference'
import { DateTimeInfoRouter } from './date-time-info'
import { DecodeStringRouter } from './decode-string'
import { EncodeStringRouter } from './encode-string'
import { FileToStringRouter } from './file-to-string'
import { FilterCollectionRouter } from './filter-collection'
import { FlipImageRouter } from './flip-image'
import { FormatCurrencyRouter } from './format-currency'
import { FormatDateTimeRouter } from './format-date-time'
import { GenerateGuidRouter } from './generate-guid'
import { GenerateHashRouter } from './generate-hash'
import { GenerateQRCodeRouter } from './generate-qr-code'
import { JSONtoCSVRouter } from './jso-nto-csv'
import { JSONtoHTMLRouter } from './jso-nto-html'
import { JSONtoXMLRouter } from './jso-nto-xml'
import { JoinStringsRouter } from './join-strings'
import { MarketIndexRouter } from './market-index'
import { QueryJSONRouter } from './query-json'
import { QueryXMLRouter } from './query-xml'
import { RandomNumberRouter } from './random-number'
import { RedactStringRouter } from './redact-string'
import { RemoveFromCollectionRouter } from './remove-from-collection'
import { ReplaceStringRouter } from './replace-string'
import { ReplaceValuesInCollectionRouter } from './replace-values-in-collection'
import { ResizeImageRouter } from './resize-image'
import { RotateImageRouter } from './rotate-image'
import { RoundNumberRouter } from './round-number'
import { ShortenLinkRouter } from './shorten-link'
import { SortCollectionRouter } from './sort-collection'
import { SpeechToTextRouter } from './speech-to-text'
import { SplitCollectionRouter } from './split-collection'
import { SplitStringRouter } from './split-string'
import { StandardDeviationRouter } from './standard-deviation'
import { StockPricesRouter } from './stock-prices'
import { StringToFileRouter } from './string-to-file'
import { TextToSpeechRouter } from './text-to-speech'
import { TranslateStringRouter } from './translate-string'
import { TrimStringRouter } from './trim-string'
import { URLDecodeRouter } from './url-decode'
import { URLEncodeRouter } from './url-encode'
import { ValidateEmailRouter } from './validate-email'
import { VerifyHashRouter } from './verify-hash'
import { WatermarkImageRouter } from './watermark-image'
import { WorldTimeRouter } from './world-time'
import { XMLtoJSONRouter } from './xm-lto-json'

const t = initTRPC.create()

export const appRouter = t.router({
  AddToCollection: AddToCollectionRouter,
  CSVtoJSON: CSVtoJSONRouter,
  CalculateAbsolute: CalculateAbsoluteRouter,
  CalculateAddition: CalculateAdditionRouter,
  CalculateAverage: CalculateAverageRouter,
  CalculateCosine: CalculateCosineRouter,
  CalculateDivision: CalculateDivisionRouter,
  CalculateLogarithm: CalculateLogarithmRouter,
  CalculateMedian: CalculateMedianRouter,
  CalculateMinMax: CalculateMinMaxRouter,
  CalculateModulo: CalculateModuloRouter,
  CalculateMultiplication: CalculateMultiplicationRouter,
  CalculateNthRoot: CalculateNthRootRouter,
  CalculatePower: CalculatePowerRouter,
  CalculateSine: CalculateSineRouter,
  CalculateSquareRoot: CalculateSquareRootRouter,
  CalculateSubtraction: CalculateSubtractionRouter,
  CalculateSum: CalculateSumRouter,
  CalculateTangent: CalculateTangentRouter,
  CalculateVariance: CalculateVarianceRouter,
  CollectionContainsNumber: CollectionContainsNumberRouter,
  CollectionContainsString: CollectionContainsStringRouter,
  CollectionEndsWithString: CollectionEndsWithStringRouter,
  CollectionStartsWithString: CollectionStartsWithStringRouter,
  CollectionToJSON: CollectionToJSONRouter,
  CollectionToXML: CollectionToXMLRouter,
  CompareStrings: CompareStringsRouter,
  ContainsString: ContainsStringRouter,
  ConvertAngle: ConvertAngleRouter,
  ConvertArea: ConvertAreaRouter,
  ConvertCase: ConvertCaseRouter,
  ConvertCurrency: ConvertCurrencyRouter,
  ConvertDistance: ConvertDistanceRouter,
  ConvertDuration: ConvertDurationRouter,
  ConvertEnergy: ConvertEnergyRouter,
  ConvertImage: ConvertImageRouter,
  ConvertPower: ConvertPowerRouter,
  ConvertSpeed: ConvertSpeedRouter,
  ConvertTemperature: ConvertTemperatureRouter,
  ConvertVolume: ConvertVolumeRouter,
  ConvertWeight: ConvertWeightRouter,
  CountCollection: CountCollectionRouter,
  CropImage: CropImageRouter,
  DateTimeDifference: DateTimeDifferenceRouter,
  DateTimeInfo: DateTimeInfoRouter,
  DecodeString: DecodeStringRouter,
  EncodeString: EncodeStringRouter,
  FileToString: FileToStringRouter,
  FilterCollection: FilterCollectionRouter,
  FlipImage: FlipImageRouter,
  FormatCurrency: FormatCurrencyRouter,
  FormatDateTime: FormatDateTimeRouter,
  GenerateGuid: GenerateGuidRouter,
  GenerateHash: GenerateHashRouter,
  GenerateQRCode: GenerateQRCodeRouter,
  JSONtoCSV: JSONtoCSVRouter,
  JSONtoHTML: JSONtoHTMLRouter,
  JSONtoXML: JSONtoXMLRouter,
  JoinStrings: JoinStringsRouter,
  MarketIndex: MarketIndexRouter,
  QueryJSON: QueryJSONRouter,
  QueryXML: QueryXMLRouter,
  RandomNumber: RandomNumberRouter,
  RedactString: RedactStringRouter,
  RemoveFromCollection: RemoveFromCollectionRouter,
  ReplaceString: ReplaceStringRouter,
  ReplaceValuesInCollection: ReplaceValuesInCollectionRouter,
  ResizeImage: ResizeImageRouter,
  RotateImage: RotateImageRouter,
  RoundNumber: RoundNumberRouter,
  ShortenLink: ShortenLinkRouter,
  SortCollection: SortCollectionRouter,
  SpeechToText: SpeechToTextRouter,
  SplitCollection: SplitCollectionRouter,
  SplitString: SplitStringRouter,
  StandardDeviation: StandardDeviationRouter,
  StockPrices: StockPricesRouter,
  StringToFile: StringToFileRouter,
  TextToSpeech: TextToSpeechRouter,
  TranslateString: TranslateStringRouter,
  TrimString: TrimStringRouter,
  URLDecode: URLDecodeRouter,
  URLEncode: URLEncodeRouter,
  ValidateEmail: ValidateEmailRouter,
  VerifyHash: VerifyHashRouter,
  WatermarkImage: WatermarkImageRouter,
  WorldTime: WorldTimeRouter,
  XMLtoJSON: XMLtoJSONRouter,
})
