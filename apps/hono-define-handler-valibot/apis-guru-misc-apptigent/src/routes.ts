import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const InputCalculateMinMaxSchema = v.pipe(
  v.object({
    input: v.pipe(v.array(v.number()), v.description('Colllection of values to calculate')),
    type: v.pipe(
      v.optional(v.picklist(['Minimum', 'Maximum']), 'Minimum'),
      v.description('Minimum or Maximum'),
    ),
  }),
  v.metadata({ examples: [{ input: [1, 2, 3, 4, 5], type: 'Minimum' }] }),
)

export type InputCalculateMinMax = v.InferOutput<typeof InputCalculateMinMaxSchema>

export const InputCalculateNumberSchema = v.pipe(
  v.object({
    decimals: v.pipe(
      v.pipe(v.number(), v.minValue(0)),
      v.description('Round to number of decimal places'),
    ),
    input: v.pipe(v.number(), v.description('Numeric value to calculate')),
  }),
  v.metadata({ examples: [{ decimals: 2, input: 0.195928 }] }),
)

export type InputCalculateNumber = v.InferOutput<typeof InputCalculateNumberSchema>

export const InputCalculateNumbersSchema = v.pipe(
  v.object({
    decimals: v.pipe(
      v.pipe(v.number(), v.minValue(0)),
      v.description('Round to number of decimal places'),
    ),
    input: v.pipe(v.number(), v.description('Numeric value')),
    value: v.pipe(v.number(), v.description('Addend, subtrahend, factor, divisor or radicand')),
  }),
  v.metadata({ examples: [{ decimals: 2, input: 4, value: 2 }] }),
)

export type InputCalculateNumbers = v.InferOutput<typeof InputCalculateNumbersSchema>

export const InputCalculatePowerSchema = v.pipe(
  v.object({
    decimals: v.pipe(
      v.pipe(v.number(), v.minValue(0)),
      v.description('Round to number of decimal places'),
    ),
    input: v.pipe(v.number(), v.description('Number to raise')),
    power: v.pipe(v.number(), v.description('Power')),
  }),
  v.metadata({ examples: [{ decimals: 2, input: 5.53, power: 4 }] }),
)

export type InputCalculatePower = v.InferOutput<typeof InputCalculatePowerSchema>

export const InputCalculateSeriesSchema = v.pipe(
  v.object({
    decimals: v.pipe(
      v.pipe(v.number(), v.minValue(0)),
      v.description('Round to number of decimal places'),
    ),
    input: v.pipe(v.array(v.number()), v.description('Colllection of values to calculate')),
  }),
  v.metadata({ examples: [{ decimals: 2, input: [1, 2, 3, 4, 5] }] }),
)

export type InputCalculateSeries = v.InferOutput<typeof InputCalculateSeriesSchema>

export const InputCaseConversionSchema = v.pipe(
  v.object({
    alphacase: v.pipe(
      v.picklist(['Upper', 'Lower', 'Title']),
      v.description('Case of conversion result'),
    ),
    input: v.pipe(v.string(), v.description('String containing the text to convert')),
  }),
  v.metadata({ examples: [{ alphacase: 'Upper', input: 'the brown cow' }] }),
)

export type InputCaseConversion = v.InferOutput<typeof InputCaseConversionSchema>

export const InputCollectionConversionSchema = v.pipe(
  v.object({
    input: v.pipe(v.array(v.string()), v.description('Collection containing strings to convert')),
    name: v.pipe(v.string(), v.description('Collection name')),
  }),
  v.metadata({ examples: [{ input: ['a', 'b', 'c', 'd', 'e'], name: 'Items' }] }),
)

export type InputCollectionConversion = v.InferOutput<typeof InputCollectionConversionSchema>

export const InputCollectionConversionXMLSchema = v.pipe(
  v.object({
    child: v.pipe(v.string(), v.description('Name of child XML node(s)')),
    input: v.pipe(v.array(v.string()), v.description('Collection containing strings to convert')),
    root: v.pipe(v.string(), v.description('Name of root XML node')),
  }),
  v.metadata({ examples: [{ child: 'Item', input: ['a', 'b', 'c', 'd', 'e'], root: 'Items' }] }),
)

export type InputCollectionConversionXML = v.InferOutput<typeof InputCollectionConversionXMLSchema>

export const InputCollectionCountSchema = v.pipe(
  v.object({ input: v.pipe(v.array(v.string()), v.description('Collection of items to count')) }),
  v.metadata({ examples: [{ input: ['a', 'd', 'c', 'b', 'e'] }] }),
)

export type InputCollectionCount = v.InferOutput<typeof InputCollectionCountSchema>

export const InputCollectionFilterSchema = v.pipe(
  v.object({
    input: v.pipe(v.array(v.string()), v.description('Collection of strings to filter')),
    keywords: v.pipe(v.string(), v.description('Keywords (separate multiple values with commas)')),
    match: v.pipe(
      v.optional(v.picklist(['Any', 'All', 'None']), 'Any'),
      v.description('Match type'),
    ),
  }),
  v.metadata({
    examples: [
      { input: ['the cow', 'jumped over', 'the moon'], keywords: 'cow,moon', match: 'Any' },
    ],
  }),
)

export type InputCollectionFilter = v.InferOutput<typeof InputCollectionFilterSchema>

export const InputCollectionModifySchema = v.pipe(
  v.object({
    index: v.optional(
      v.pipe(
        v.string(),
        v.description('Index position for operation (leave blank to specify end of collection)'),
      ),
    ),
    input: v.pipe(v.array(v.string()), v.description('Collection of values or objects to modify')),
    item: v.optional(
      v.pipe(v.string(), v.description('Item (for multiple items, leave blank and use Items)')),
    ),
    items: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Items (Collection, for a single item leave blank and use Item)'),
      ),
    ),
  }),
  v.metadata({ examples: [{ index: '0', input: ['a', 'b', 'c'], item: 'd', items: '' }] }),
)

export type InputCollectionModify = v.InferOutput<typeof InputCollectionModifySchema>

export const InputCollectionReplaceSchema = v.pipe(
  v.object({
    ignoreCase: v.pipe(
      v.optional(v.union([v.literal(true), v.literal(false)]), true),
      v.description('Ignore case'),
    ),
    input: v.pipe(v.array(v.string()), v.description('Collection of strings')),
    match: v.pipe(v.string(), v.description('Match value')),
    replacement: v.pipe(v.string(), v.description('Replacement value')),
  }),
  v.metadata({
    examples: [
      {
        ignoreCase: true,
        input: ['the brown cow', 'jumped over', 'the brown dog'],
        match: 'Brown',
        replacement: 'spotted',
      },
    ],
  }),
)

export type InputCollectionReplace = v.InferOutput<typeof InputCollectionReplaceSchema>

export const InputCollectionSearchSchema = v.pipe(
  v.object({
    ignorecase: v.optional(
      v.pipe(
        v.union([v.literal(true), v.literal(false)]),
        v.description('Ignore case when performing comparison'),
      ),
    ),
    input: v.pipe(v.array(v.string()), v.description('Collection of strings to search')),
    match: v.pipe(v.string(), v.description('Text to match')),
    trim: v.optional(
      v.pipe(
        v.union([v.literal(true), v.literal(false)]),
        v.description('Trim white space from comparison string'),
      ),
    ),
  }),
  v.metadata({
    examples: [{ ignorecase: true, input: ['the', 'brown', 'cow '], match: 'cow', trim: true }],
  }),
)

export type InputCollectionSearch = v.InferOutput<typeof InputCollectionSearchSchema>

export const InputCollectionSearchNumericSchema = v.pipe(
  v.object({
    input: v.pipe(v.array(v.number()), v.description('Collection of strings to search')),
    match: v.pipe(v.number(), v.description('Number to match')),
    type: v.pipe(
      v.optional(v.picklist(['Integer', 'Decimal']), 'Integer'),
      v.description('Type of number - integer or decimal'),
    ),
  }),
  v.metadata({
    examples: [
      { input: [1.25, 10.5, 20.75, 51.25, 119.6, 301.25], match: '1.25,', type: 'Decimal' },
    ],
  }),
)

export type InputCollectionSearchNumeric = v.InferOutput<typeof InputCollectionSearchNumericSchema>

export const InputCollectionSortSchema = v.pipe(
  v.object({
    input: v.pipe(v.array(v.string()), v.description('Collection of strings to sort')),
    order: v.pipe(
      v.optional(v.picklist(['Ascending', 'Descending']), 'Ascending'),
      v.description('Sort order'),
    ),
  }),
  v.metadata({ examples: [{ input: ['a', 'd', 'c', 'b', 'e'], order: 'Ascending' }] }),
)

export type InputCollectionSort = v.InferOutput<typeof InputCollectionSortSchema>

export const InputCollectionSplitSchema = v.pipe(
  v.object({
    index: v.optional(
      v.pipe(v.string(), v.description('Index location to split (leave empty to use Match value)')),
    ),
    input: v.pipe(v.array(v.string()), v.description('Collection of items to split')),
    match: v.optional(
      v.pipe(
        v.string(),
        v.description('String to match (explicit, case-insensitive, leave empty to use Index)'),
      ),
    ),
  }),
  v.metadata({
    examples: [{ index: '', input: ['the cow', 'jumped over', 'the moon'], match: 'jumped over' }],
  }),
)

export type InputCollectionSplit = v.InferOutput<typeof InputCollectionSplitSchema>

export const InputConvertAngleSchema = v.pipe(
  v.object({
    input: v.number(),
    source: v.picklist([
      'Arcminute',
      'Arcsecond',
      'Centiradian',
      'Deciradian',
      'Degree',
      'Gradian',
      'Microdegree',
      'Microradian',
      'Millidegree',
      'Milliradian',
      'Nanodegree',
      'Nanoradian',
      'Radian',
      'Revolution',
    ]),
    target: v.picklist([
      'Arcminute',
      'Arcsecond',
      'Centiradian',
      'Deciradian',
      'Degree',
      'Gradian',
      'Microdegree',
      'Microradian',
      'Millidegree',
      'Milliradian',
      'Nanodegree',
      'Nanoradian',
      'Radian',
      'Revolution',
    ]),
  }),
  v.metadata({ examples: [{ input: 16.036844, source: 'Arcminute', target: 'Arcsecond' }] }),
)

export type InputConvertAngle = v.InferOutput<typeof InputConvertAngleSchema>

export const InputConvertAreaSchema = v.pipe(
  v.object({
    input: v.number(),
    source: v.picklist([
      'Acre',
      'Hectare',
      'SquareCentimeter',
      'SquareDecimeter',
      'SquareFoot',
      'SquareInch',
      'SquareKilometer',
      'SquareMeter',
      'SquareMicrometer',
      'SquareMile',
      'SquareMillimeter',
      'SquareYard',
    ]),
    target: v.picklist([
      'Acre',
      'Hectare',
      'SquareCentimeter',
      'SquareDecimeter',
      'SquareFoot',
      'SquareInch',
      'SquareKilometer',
      'SquareMeter',
      'SquareMicrometer',
      'SquareMile',
      'SquareMillimeter',
      'SquareYard',
    ]),
  }),
  v.metadata({ examples: [{ input: 0.416714, source: 'Acre', target: 'SquareFoot' }] }),
)

export type InputConvertArea = v.InferOutput<typeof InputConvertAreaSchema>

export const InputConvertDistanceSchema = v.pipe(
  v.object({
    input: v.number(),
    source: v.picklist([
      'Centimeter',
      'Decimeter',
      'Fathom',
      'Foot',
      'Hectometer',
      'Inch',
      'Kilometer',
      'LightYear',
      'Meter',
      'Micrometer',
      'Mile',
      'Millimeter',
      'Nanometer',
      'NauticalMile',
      'Yard',
    ]),
    target: v.picklist([
      'Centimeter',
      'Decimeter',
      'Fathom',
      'Foot',
      'Hectometer',
      'Inch',
      'Kilometer',
      'LightYear',
      'Meter',
      'Micrometer',
      'Mile',
      'Millimeter',
      'Nanometer',
      'NauticalMile',
      'Yard',
    ]),
  }),
  v.metadata({ examples: [{ input: 0.525505, source: 'Meter', target: 'Foot' }] }),
)

export type InputConvertDistance = v.InferOutput<typeof InputConvertDistanceSchema>

export const InputConvertDurationSchema = v.pipe(
  v.object({
    input: v.number(),
    source: v.picklist([
      'Day',
      'Hour',
      'Microsecond',
      'Millisecond',
      'Minute',
      'Month',
      'Nanosecond',
      'Second',
      'Week',
      'Year',
    ]),
    target: v.picklist([
      'Day',
      'Hour',
      'Microsecond',
      'Millisecond',
      'Minute',
      'Month',
      'Nanosecond',
      'Second',
      'Week',
      'Year',
    ]),
  }),
  v.metadata({ examples: [{ input: 0.66375, source: 'Day', target: 'Hour' }] }),
)

export type InputConvertDuration = v.InferOutput<typeof InputConvertDurationSchema>

export const InputConvertEnergySchema = v.pipe(
  v.object({
    input: v.number(),
    source: v.picklist([
      'BritishThermalUnit',
      'Calorie',
      'ElectronVolt',
      'FootPound',
      'GigawattHour',
      'Joule',
      'Kilocalorie',
      'Kilojoule',
      'KilowattHour',
      'Megajoule',
      'MegawattHour',
      'TerawattHour',
      'Therm (EU)',
      'Therm (UK)',
      'Therm (US)',
      'WattHour',
    ]),
    target: v.picklist([
      'BritishThermalUnit',
      'Calorie',
      'ElectronVolt',
      'FootPound',
      'GigawattHour',
      'Joule',
      'Kilocalorie',
      'Kilojoule',
      'KilowattHour',
      'Megajoule',
      'MegawattHour',
      'TerawattHour',
      'Therm (EU)',
      'Therm (UK)',
      'Therm (US)',
      'WattHour',
    ]),
  }),
  v.metadata({ examples: [{ input: 0.397155, source: 'Calorie', target: 'Joule' }] }),
)

export type InputConvertEnergy = v.InferOutput<typeof InputConvertEnergySchema>

export const InputConvertPowerSchema = v.pipe(
  v.object({
    input: v.number(),
    source: v.picklist([
      'BritishThermalUnitPerHour',
      'Decawatt',
      'Deciwatt',
      'ElectricalHorsepower',
      'Femtowatt',
      'Gigawatt',
      'HydraulicHorsepower',
      'Kilowatt',
      'MechanicalHorsepower',
      'Megawatt',
      'Microwatt',
      'Milliwatt',
      'Nanowatt',
      'Petawatt',
      'Picowatt',
      'Terawatt',
      'Watt',
    ]),
    target: v.picklist([
      'BritishThermalUnitPerHour',
      'Decawatt',
      'Deciwatt',
      'ElectricalHorsepower',
      'Femtowatt',
      'Gigawatt',
      'HydraulicHorsepower',
      'Kilowatt',
      'MechanicalHorsepower',
      'Megawatt',
      'Microwatt',
      'Milliwatt',
      'Nanowatt',
      'Petawatt',
      'Picowatt',
      'Terawatt',
      'Watt',
    ]),
  }),
  v.metadata({ examples: [{ input: 0.866107, source: 'Gigawatt', target: 'Kilowatt' }] }),
)

export type InputConvertPower = v.InferOutput<typeof InputConvertPowerSchema>

export const InputConvertSpeedSchema = v.pipe(
  v.object({
    input: v.number(),
    source: v.picklist([
      'CentimeterPerHour',
      'CentimeterPerMinute',
      'CentimeterPerSecond',
      'DecimeterPerMinute',
      'DecimeterPerSecond',
      'FootPerHour',
      'FootPerMinute',
      'FootPerSecond',
      'InchPerHour',
      'InchPerMinute',
      'InchPerSecond',
      'KilometerPerHour',
      'KilometerPerMinute',
      'KilometerPerSecond',
      'Knot',
      'MeterPerHour',
      'MeterPerMinute',
      'MeterPerSecond',
      'MicrometerPerMinute',
      'MicrometerPerSecond',
      'MilePerHour',
      'MillimeterPerHour',
      'MillimeterPerMinute',
      'MillimeterPerSecond',
      'NanometerPerMinute',
      'NanometerPerSecond',
      'YardPerHour',
      'YardPerMinute',
      'YardPerSecond',
    ]),
    target: v.picklist([
      'CentimeterPerHour',
      'CentimeterPerMinute',
      'CentimeterPerSecond',
      'DecimeterPerMinute',
      'DecimeterPerSecond',
      'FootPerHour',
      'FootPerMinute',
      'FootPerSecond',
      'InchPerHour',
      'InchPerMinute',
      'InchPerSecond',
      'KilometerPerHour',
      'KilometerPerMinute',
      'KilometerPerSecond',
      'Knot',
      'MeterPerHour',
      'MeterPerMinute',
      'MeterPerSecond',
      'MicrometerPerMinute',
      'MicrometerPerSecond',
      'MilePerHour',
      'MillimeterPerHour',
      'MillimeterPerMinute',
      'MillimeterPerSecond',
      'NanometerPerMinute',
      'NanometerPerSecond',
      'YardPerHour',
      'YardPerMinute',
      'YardPerSecond',
    ]),
  }),
  v.metadata({ examples: [{ input: 0.278054, source: 'Knot', target: 'MilePerHour' }] }),
)

export type InputConvertSpeed = v.InferOutput<typeof InputConvertSpeedSchema>

export const InputConvertTemperatureSchema = v.pipe(
  v.object({
    input: v.number(),
    source: v.picklist(['Celsius', 'Fahrenheit', 'Newton', 'Kelvin']),
    target: v.picklist(['Celsius', 'Fahrenheit', 'Newton', 'Kelvin']),
  }),
  v.metadata({ examples: [{ input: 10, source: 'Celsius', target: 'Fahrenheit' }] }),
)

export type InputConvertTemperature = v.InferOutput<typeof InputConvertTemperatureSchema>

export const InputConvertVolumeSchema = v.pipe(
  v.object({
    input: v.number(),
    source: v.picklist([
      'Centiliter',
      'CubicCentimeter',
      'CubicDecimeter',
      'CubicFoot',
      'CubicHectometer',
      'CubicInch',
      'CubicKilometer',
      'CubicMeter',
      'CubicMillimeter',
      'CubicYard',
      'Deciliter',
      'ImperialBeerBarrel',
      'ImperialGallon',
      'ImperialOunce',
      'ImperialPint',
      'Kiloliter',
      'Liter',
      'Microliter',
      'Milliliter',
      'Gallon',
      'Cup',
      'Ounce',
      'Pint',
      'Quart',
      'Tablespoon',
      'Teaspoon',
    ]),
    target: v.picklist([
      'Centiliter',
      'CubicCentimeter',
      'CubicDecimeter',
      'CubicFoot',
      'CubicHectometer',
      'CubicInch',
      'CubicKilometer',
      'CubicMeter',
      'CubicMillimeter',
      'CubicYard',
      'Deciliter',
      'ImperialBeerBarrel',
      'ImperialGallon',
      'ImperialOunce',
      'ImperialPint',
      'Kiloliter',
      'Liter',
      'Microliter',
      'Milliliter',
      'Gallon',
      'Cup',
      'Ounce',
      'Pint',
      'Quart',
      'Tablespoon',
      'Teaspoon',
    ]),
  }),
  v.metadata({ examples: [{ input: 1.5, source: 'CubicFoot', target: 'CubicMeter' }] }),
)

export type InputConvertVolume = v.InferOutput<typeof InputConvertVolumeSchema>

export const InputConvertWeightSchema = v.pipe(
  v.object({
    input: v.number(),
    source: v.picklist([
      'Centigram',
      'Decagram',
      'Decigram',
      'Grain',
      'Gram',
      'Hectogram',
      'Kilogram',
      'Microgram',
      'Milligram',
      'Nanogram',
      'Ounce',
      'Pound',
      'Stone',
      'Solar Mass',
      'Earth Mass',
      'Slug',
      'Short Ton',
      'Long Ton',
      'Ton',
      'Megaton',
      'Short Hundredweight',
      'Long Hundredweight',
    ]),
    target: v.picklist([
      'Centigram',
      'Decagram',
      'Decigram',
      'Grain',
      'Gram',
      'Hectogram',
      'Kilogram',
      'Microgram',
      'Milligram',
      'Nanogram',
      'Ounce',
      'Pound',
      'Stone',
      'Ton',
    ]),
  }),
  v.metadata({ examples: [{ input: 5.7, source: 'Gram', target: 'Ounce' }] }),
)

export type InputConvertWeight = v.InferOutput<typeof InputConvertWeightSchema>

export const InputCsvConversionJSONSchema = v.pipe(
  v.object({
    header: v.pipe(v.optional(v.boolean(), true), v.description('Include header row')),
    input: v.pipe(v.string(), v.description('CSV string')),
  }),
  v.metadata({
    examples: [
      {
        header: true,
        input: 'Property1,Property2,Property3\r\nvalue,value,value\r\nvalue,value,value',
      },
    ],
  }),
)

export type InputCsvConversionJSON = v.InferOutput<typeof InputCsvConversionJSONSchema>

export const InputCurrencyConversionSchema = v.pipe(
  v.object({
    input: v.pipe(v.number(), v.description('Amount to convert')),
    source: v.optional(
      v.picklist([
        'USD',
        'AUD',
        'BGN',
        'BRL',
        'CAD',
        'CHF',
        'CNY',
        'CZK',
        'DKK',
        'EUR',
        'GBP',
        'HKD',
        'HRK',
        'HUF',
        'IDR',
        'ILS',
        'INR',
        'ISK',
        'JPY',
        'KRW',
        'MXN',
        'MYR',
        'NOK',
        'NZD',
        'PHP',
        'PLN',
        'RON',
        'RUB',
        'SGD',
        'SEK',
        'THB',
        'TRY',
        'ZAR',
      ]),
      'USD',
    ),
    target: v.picklist([
      'USD',
      'AUD',
      'BGN',
      'BRL',
      'CAD',
      'CHF',
      'CNY',
      'CZK',
      'DKK',
      'EUR',
      'GBP',
      'HKD',
      'HRK',
      'HUF',
      'IDR',
      'ILS',
      'INR',
      'ISK',
      'JPY',
      'KRW',
      'MXN',
      'MYR',
      'NOK',
      'NZD',
      'PHP',
      'PLN',
      'RON',
      'RUB',
      'SGD',
      'SEK',
      'THB',
      'TRY',
      'ZAR',
    ]),
  }),
  v.metadata({ examples: [{ input: 100.25, source: 'USD', target: 'CAD' }] }),
)

export type InputCurrencyConversion = v.InferOutput<typeof InputCurrencyConversionSchema>

export const InputCurrencyFormatSchema = v.pipe(
  v.object({
    input: v.pipe(v.number(), v.description('Amount to format')),
    target: v.picklist([
      'USD',
      'AUD',
      'BGN',
      'BRL',
      'CAD',
      'CHF',
      'CNY',
      'CZK',
      'DKK',
      'EUR',
      'GBP',
      'HKD',
      'HRK',
      'HUF',
      'IDR',
      'ILS',
      'INR',
      'ISK',
      'JPY',
      'KRW',
      'MXN',
      'MYR',
      'NOK',
      'NZD',
      'PHP',
      'PLN',
      'RON',
      'RUB',
      'SGD',
      'SEK',
      'THB',
      'TRY',
      'ZAR',
    ]),
  }),
  v.metadata({ examples: [{ input: 10980.79, target: 'GBP' }] }),
)

export type InputCurrencyFormat = v.InferOutput<typeof InputCurrencyFormatSchema>

export const InputDataQuerySchema = v.pipe(
  v.object({
    input: v.pipe(v.string(), v.description('XML or JSON string')),
    query: v.pipe(v.string(), v.description('XPath or JSONPath query')),
  }),
  v.metadata({
    examples: [
      {
        input:
          '{"properties": [{"name":"ID","value":"1234"},{"name":"Title","value":"Some Title"}]}',
        query: '$.properties[?(@.name == "ID")].value',
      },
    ],
  }),
)

export type InputDataQuery = v.InferOutput<typeof InputDataQuerySchema>

export const InputDateTimeConversionSchema = v.pipe(
  v.object({
    format: v.optional(
      v.pipe(v.string(), v.description("Display format (defaults to 'yyyy-MM-dd HH:mm:ss')")),
    ),
    input: v.pipe(v.string(), v.description('Source date and time')),
    source: v.optional(
      v.picklist([
        'GMT Standard Time - (GMT) Greenwich Mean Time : Dublin, Edinburgh, Lisbon, London',
        'Greenwich Standard Time - (GMT) Monrovia, Reykjavik',
        'W. Europe Standard Time - (GMT+01:00) Amsterdam, Berlin, Bern, Rome, Stockholm, Vienna',
        'Central Europe Standard Time - (GMT+01:00) Belgrade, Bratislava, Budapest, Ljubljana, Prague',
        'Central European Standard Time - (GMT+01:00) Sarajevo, Skopje, Warsaw, Zagreb',
        'W. Central Africa Standard Time - (GMT+01:00) West Central Africa',
        'GTB Standard Time - (GMT+02:00) Athens, Bucharest, Istanbul',
        'Middle East Standard Time - (GMT+02:00) Beirut',
        'Egypt Standard Time - (GMT+02:00) Cairo',
        'South Africa Standard Time - (GMT+02:00) Harare, Pretoria',
        'FLE Standard Time - (GMT+02:00) Helsinki, Kyiv, Riga, Sofia, Tallinn, Vilnius',
        'Israel Standard Time - (GMT+02:00) Jerusalem',
        'E. Europe Standard Time - (GMT+02:00) Minsk',
        'Namibia Standard Time - (GMT+02:00) Windhoek',
        'Arabic Standard Time - (GMT+03:00) Baghdad',
        'Arab Standard Time - (GMT+03:00) Kuwait, Riyadh',
        'Russian Standard Time - (GMT+03:00) Moscow, St. Petersburg, Volgograd',
        'E. Africa Standard Time - (GMT+03:00) Nairobi',
        'Georgian Standard Time - (GMT+03:00) Tbilisi',
        'Iran Standard Time - (GMT+03:30) Tehran',
        'Arabian Standard Time - (GMT+04:00) Abu Dhabi, Muscat',
        'Azerbaijan Standard Time - (GMT+04:00) Baku',
        'Mauritius Standard Time - (GMT+04:00) Port Louis',
        'Caucasus Standard Time - (GMT+04:00) Yerevan',
        'Afghanistan Standard Time - (GMT+04:30) Kabul',
        'Ekaterinburg Standard Time - (GMT+05:00) Ekaterinburg',
        'Pakistan Standard Time - (GMT+05:00) Islamabad, Karachi',
        'West Asia Standard Time - (GMT+05:00) Tashkent',
        'India Standard Time - (GMT+05:30) Chennai, Kolkata, Mumbai, New Delhi',
        'Sri Lanka Standard Time - (GMT+05:30) Sri Jayawardenepura',
        'Nepal Standard Time - (GMT+05:45) Kathmandu',
        'N. Central Asia Standard Time - (GMT+06:00) Almaty, Novosibirsk',
        'Central Asia Standard Time - (GMT+06:00) Astana, Dhaka',
        'Myanmar Standard Time - (GMT+06:30) Yangon (Rangoon)',
        'SE Asia Standard Time - (GMT+07:00) Bangkok, Hanoi, Jakarta',
        'North Asia Standard Time - (GMT+07:00) Krasnoyarsk',
        'China Standard Time - (GMT+08:00) Beijing, Chongqing, Hong Kong, Urumqi',
        'North Asia East Standard Time - (GMT+08:00) Irkutsk, Ulaan Bataar',
        'Singapore Standard Time - (GMT+08:00) Kuala Lumpur, Singapore',
        'W. Australia Standard Time - (GMT+08:00) Perth',
        'Taipei Standard Time - (GMT+08:00) Taipei',
        'Tokyo Standard Time - (GMT+09:00) Osaka, Sapporo, Tokyo',
        'Korea Standard Time - (GMT+09:00) Seoul',
        'Yakutsk Standard Time - (GMT+09:00) Yakutsk',
        'Cen. Australia Standard Time - (GMT+09:30) Adelaide',
        'AUS Central Standard Time - (GMT+09:30) Darwin',
        'E. Australia Standard Time - (GMT+10:00) Brisbane',
        'AUS Eastern Standard Time - (GMT+10:00) Canberra, Melbourne, Sydney',
        'West Pacific Standard Time - (GMT+10:00) Guam, Port Moresby',
        'Tasmania Standard Time - (GMT+10:00) Hobart',
        'Vladivostok Standard Time - (GMT+10:00) Vladivostok',
        'Central Pacific Standard Time - (GMT+11:00) Magadan, Solomon Is., New Caledonia',
        'New Zealand Standard Time - (GMT+12:00) Auckland, Wellington',
        'Fiji Standard Time - (GMT+12:00) Fiji, Kamchatka, Marshall Is.',
        "Tonga Standard Time - (GMT+13:00) Nuku'alofa",
        'Azores Standard Time - (GMT-01:00) Azores',
        'Cape Verde Standard Time - (GMT-01:00) Cape Verde Is.',
        'Mid-Atlantic Standard Time - (GMT-02:00) Mid-Atlantic',
        'E. South America Standard Time - (GMT-03:00) Brasilia',
        'Argentina Standard Time - (GMT-03:00) Buenos Aires',
        'SA Eastern Standard Time - (GMT-03:00) Georgetown',
        'Greenland Standard Time - (GMT-03:00) Greenland',
        'Montevideo Standard Time - (GMT-03:00) Montevideo',
        'Newfoundland Standard Time - (GMT-03:30) Newfoundland',
        'Atlantic Standard Time - (GMT-04:00) Atlantic Time (Canada)',
        'SA Western Standard Time - (GMT-04:00) La Paz',
        'Central Brazilian Standard Time - (GMT-04:00) Manaus',
        'Pacific SA Standard Time - (GMT-04:00) Santiago',
        'Venezuela Standard Time - (GMT-04:30) Caracas',
        'SA Pacific Standard Time - (GMT-05:00) Bogota, Lima, Quito, Rio Branco',
        'Eastern Standard Time - (GMT-05:00) Eastern Time (US & Canada)',
        'US Eastern Standard Time - (GMT-05:00) Indiana (East)',
        'Central America Standard Time - (GMT-06:00) Central America',
        'Central Standard Time - (GMT-06:00) Central Time (US & Canada)',
        'Central Standard Time (Mexico) - (GMT-06:00) Guadalajara, Mexico City, Monterrey',
        'Canada Central Standard Time - (GMT-06:00) Saskatchewan',
        'US Mountain Standard Time - (GMT-07:00) Arizona',
        'Mountain Standard Time (Mexico) - (GMT-07:00) Chihuahua, La Paz, Mazatlan',
        'Mountain Standard Time - (GMT-07:00) Mountain Time (US & Canada)',
        'Pacific Standard Time - (GMT-08:00) Pacific Time (US & Canada)',
        'Pacific Standard Time (Mexico) - (GMT-08:00) Tijuana, Baja California',
        'Alaskan Standard Time - (GMT-09:00) Alaska',
        'Hawaiian Standard Time - (GMT-10:00) Hawaii',
        'Samoa Standard Time - (GMT-11:00) Midway Island, Samoa',
        'Dateline Standard Time - (GMT-12:00) International Date Line West',
      ]),
      'GMT Standard Time - (GMT) Greenwich Mean Time : Dublin, Edinburgh, Lisbon, London',
    ),
    target: v.optional(
      v.picklist([
        'GMT Standard Time - (GMT) Greenwich Mean Time : Dublin, Edinburgh, Lisbon, London',
        'Greenwich Standard Time - (GMT) Monrovia, Reykjavik',
        'W. Europe Standard Time - (GMT+01:00) Amsterdam, Berlin, Bern, Rome, Stockholm, Vienna',
        'Central Europe Standard Time - (GMT+01:00) Belgrade, Bratislava, Budapest, Ljubljana, Prague',
        'Central European Standard Time - (GMT+01:00) Sarajevo, Skopje, Warsaw, Zagreb',
        'W. Central Africa Standard Time - (GMT+01:00) West Central Africa',
        'GTB Standard Time - (GMT+02:00) Athens, Bucharest, Istanbul',
        'Middle East Standard Time - (GMT+02:00) Beirut',
        'Egypt Standard Time - (GMT+02:00) Cairo',
        'South Africa Standard Time - (GMT+02:00) Harare, Pretoria',
        'FLE Standard Time - (GMT+02:00) Helsinki, Kyiv, Riga, Sofia, Tallinn, Vilnius',
        'Israel Standard Time - (GMT+02:00) Jerusalem',
        'E. Europe Standard Time - (GMT+02:00) Minsk',
        'Namibia Standard Time - (GMT+02:00) Windhoek',
        'Arabic Standard Time - (GMT+03:00) Baghdad',
        'Arab Standard Time - (GMT+03:00) Kuwait, Riyadh',
        'Russian Standard Time - (GMT+03:00) Moscow, St. Petersburg, Volgograd',
        'E. Africa Standard Time - (GMT+03:00) Nairobi',
        'Georgian Standard Time - (GMT+03:00) Tbilisi',
        'Iran Standard Time - (GMT+03:30) Tehran',
        'Arabian Standard Time - (GMT+04:00) Abu Dhabi, Muscat',
        'Azerbaijan Standard Time - (GMT+04:00) Baku',
        'Mauritius Standard Time - (GMT+04:00) Port Louis',
        'Caucasus Standard Time - (GMT+04:00) Yerevan',
        'Afghanistan Standard Time - (GMT+04:30) Kabul',
        'Ekaterinburg Standard Time - (GMT+05:00) Ekaterinburg',
        'Pakistan Standard Time - (GMT+05:00) Islamabad, Karachi',
        'West Asia Standard Time - (GMT+05:00) Tashkent',
        'India Standard Time - (GMT+05:30) Chennai, Kolkata, Mumbai, New Delhi',
        'Sri Lanka Standard Time - (GMT+05:30) Sri Jayawardenepura',
        'Nepal Standard Time - (GMT+05:45) Kathmandu',
        'N. Central Asia Standard Time - (GMT+06:00) Almaty, Novosibirsk',
        'Central Asia Standard Time - (GMT+06:00) Astana, Dhaka',
        'Myanmar Standard Time - (GMT+06:30) Yangon (Rangoon)',
        'SE Asia Standard Time - (GMT+07:00) Bangkok, Hanoi, Jakarta',
        'North Asia Standard Time - (GMT+07:00) Krasnoyarsk',
        'China Standard Time - (GMT+08:00) Beijing, Chongqing, Hong Kong, Urumqi',
        'North Asia East Standard Time - (GMT+08:00) Irkutsk, Ulaan Bataar',
        'Singapore Standard Time - (GMT+08:00) Kuala Lumpur, Singapore',
        'W. Australia Standard Time - (GMT+08:00) Perth',
        'Taipei Standard Time - (GMT+08:00) Taipei',
        'Tokyo Standard Time - (GMT+09:00) Osaka, Sapporo, Tokyo',
        'Korea Standard Time - (GMT+09:00) Seoul',
        'Yakutsk Standard Time - (GMT+09:00) Yakutsk',
        'Cen. Australia Standard Time - (GMT+09:30) Adelaide',
        'AUS Central Standard Time - (GMT+09:30) Darwin',
        'E. Australia Standard Time - (GMT+10:00) Brisbane',
        'AUS Eastern Standard Time - (GMT+10:00) Canberra, Melbourne, Sydney',
        'West Pacific Standard Time - (GMT+10:00) Guam, Port Moresby',
        'Tasmania Standard Time - (GMT+10:00) Hobart',
        'Vladivostok Standard Time - (GMT+10:00) Vladivostok',
        'Central Pacific Standard Time - (GMT+11:00) Magadan, Solomon Is., New Caledonia',
        'New Zealand Standard Time - (GMT+12:00) Auckland, Wellington',
        'Fiji Standard Time - (GMT+12:00) Fiji, Kamchatka, Marshall Is.',
        "Tonga Standard Time - (GMT+13:00) Nuku'alofa",
        'Azores Standard Time - (GMT-01:00) Azores',
        'Cape Verde Standard Time - (GMT-01:00) Cape Verde Is.',
        'Mid-Atlantic Standard Time - (GMT-02:00) Mid-Atlantic',
        'E. South America Standard Time - (GMT-03:00) Brasilia',
        'Argentina Standard Time - (GMT-03:00) Buenos Aires',
        'SA Eastern Standard Time - (GMT-03:00) Georgetown',
        'Greenland Standard Time - (GMT-03:00) Greenland',
        'Montevideo Standard Time - (GMT-03:00) Montevideo',
        'Newfoundland Standard Time - (GMT-03:30) Newfoundland',
        'Atlantic Standard Time - (GMT-04:00) Atlantic Time (Canada)',
        'SA Western Standard Time - (GMT-04:00) La Paz',
        'Central Brazilian Standard Time - (GMT-04:00) Manaus',
        'Pacific SA Standard Time - (GMT-04:00) Santiago',
        'Venezuela Standard Time - (GMT-04:30) Caracas',
        'SA Pacific Standard Time - (GMT-05:00) Bogota, Lima, Quito, Rio Branco',
        'Eastern Standard Time - (GMT-05:00) Eastern Time (US & Canada)',
        'US Eastern Standard Time - (GMT-05:00) Indiana (East)',
        'Central America Standard Time - (GMT-06:00) Central America',
        'Central Standard Time - (GMT-06:00) Central Time (US & Canada)',
        'Central Standard Time (Mexico) - (GMT-06:00) Guadalajara, Mexico City, Monterrey',
        'Canada Central Standard Time - (GMT-06:00) Saskatchewan',
        'US Mountain Standard Time - (GMT-07:00) Arizona',
        'Mountain Standard Time (Mexico) - (GMT-07:00) Chihuahua, La Paz, Mazatlan',
        'Mountain Standard Time - (GMT-07:00) Mountain Time (US & Canada)',
        'Pacific Standard Time - (GMT-08:00) Pacific Time (US & Canada)',
        'Pacific Standard Time (Mexico) - (GMT-08:00) Tijuana, Baja California',
        'Alaskan Standard Time - (GMT-09:00) Alaska',
        'Hawaiian Standard Time - (GMT-10:00) Hawaii',
        'Samoa Standard Time - (GMT-11:00) Midway Island, Samoa',
        'Dateline Standard Time - (GMT-12:00) International Date Line West',
      ]),
      'GMT Standard Time - (GMT) Greenwich Mean Time : Dublin, Edinburgh, Lisbon, London',
    ),
  }),
  v.metadata({
    examples: [
      {
        format: 'yyyy-MM-dd HH:mm:ss',
        input: '03/10/2010 09:00:00',
        source: 'GMT Standard Time - (GMT) Greenwich Mean Time : Dublin, Edinburgh, Lisbon, London',
        target: 'Central Standard Time - (GMT-06:00) Central Time (US & Canada)',
      },
    ],
  }),
)

export type InputDateTimeConversion = v.InferOutput<typeof InputDateTimeConversionSchema>

export const InputDateTimeDifferenceSchema = v.pipe(
  v.object({
    dateTime1: v.pipe(v.string(), v.description('First date/time value')),
    dateTime2: v.pipe(v.string(), v.description('Second date/time value')),
  }),
  v.metadata({ examples: [{ dateTime1: '1/1/2010 12:37:19', dateTime2: '3/15/2011 14:27:49' }] }),
)

export type InputDateTimeDifference = v.InferOutput<typeof InputDateTimeDifferenceSchema>

export const InputDateTimeFormatSchema = v.pipe(
  v.object({
    culture: v.pipe(
      v.optional(
        v.picklist([
          'en-US',
          'af-ZA',
          'ar-AE',
          'ar-BH',
          'ar-DZ',
          'ar-EG',
          'ar-IQ',
          'ar-JO',
          'ar-KW',
          'ar-LB',
          'ar-LY',
          'ar-MA',
          'ar-OM',
          'ar-QA',
          'ar-SA',
          'ar-SY',
          'ar-TN',
          'ar-YE',
          'az-AZ',
          'be-BY',
          'bg-BG',
          'bs-BA',
          'ca-ES',
          'cs-CZ',
          'cy-GB',
          'da-DK',
          'de-AT',
          'de-CH',
          'de-DE',
          'de-LI',
          'de-LU',
          'el-GR',
          'en-AU',
          'en-BZ',
          'en-CA',
          'en-CB',
          'en-GB',
          'en-IE',
          'en-JM',
          'en-NZ',
          'en-PH',
          'en-TT',
          'en-ZA',
          'en-ZW',
          'es-AR',
          'es-BO',
          'es-CL',
          'es-CO',
          'es-CR',
          'es-DO',
          'es-EC',
          'es-ES',
          'es-GT',
          'es-HN',
          'es-MX',
          'es-NI',
          'es-PA',
          'es-PE',
          'es-PR',
          'es-PY',
          'es-SV',
          'es-UY',
          'es-VE',
          'et-EE',
          'eu-ES',
          'fa-IR',
          'fi-FI',
          'fo-FO',
          'fr-BE',
          'fr-CA',
          'fr-CH',
          'fr-FR',
          'fr-LU',
          'fr-MC',
          'gl-ES',
          'gu-IN',
          'he-IL',
          'hi-IN',
          'hr-BA',
          'hr-HR',
          'hu-HU',
          'hy-AM',
          'id-ID',
          'is-IS',
          'it-CH',
          'it-IT',
          'ja-JP',
          'ka-GE',
          'kk-KZ',
          'kn-IN',
          'ko-KR',
          'ky-KG',
          'lt-LT',
          'lv-LV',
          'mi-NZ',
          'mn-MN',
          'mr-IN',
          'ms-BN',
          'ms-MY',
          'mt-MT',
          'nl-BE',
          'nl-NL',
          'nn-NO',
          'ns-ZA',
          'pa-IN',
          'pl-PL',
          'ps-AR',
          'pt-BR',
          'pt-PT',
          'ro-RO',
          'ru-RU',
          'sa-IN',
          'sk-SK',
          'sl-SI',
          'sq-AL',
          'sr-BA',
          'sr-SP',
          'sv-FI',
          'sv-SE',
          'sw-KE',
          'ta-IN',
          'te-IN',
          'th-TH',
          'tl-PH',
          'tn-ZA',
          'tr-TR',
          'uk-UA',
          'ur-PK',
          'uz-UZ',
          'vi-VN',
          'zh-CN',
          'zh-HK',
          'zh-MO',
          'zh-SG',
          'zh-TW',
          'zu-ZA',
        ]),
        'en-US',
      ),
      v.description('Language culture'),
    ),
    format: v.pipe(v.string(), v.description('Output format')),
    input: v.pipe(v.string(), v.description('Source date and time')),
  }),
  v.metadata({ examples: [{ culture: 'en-GB', format: 'ddd', input: '03/10/2010 00:00:00' }] }),
)

export type InputDateTimeFormat = v.InferOutput<typeof InputDateTimeFormatSchema>

export const InputDateTimeInfoSchema = v.pipe(
  v.object({
    culture: v.pipe(
      v.optional(
        v.picklist([
          'en-US',
          'af-ZA',
          'ar-AE',
          'ar-BH',
          'ar-DZ',
          'ar-EG',
          'ar-IQ',
          'ar-JO',
          'ar-KW',
          'ar-LB',
          'ar-LY',
          'ar-MA',
          'ar-OM',
          'ar-QA',
          'ar-SA',
          'ar-SY',
          'ar-TN',
          'ar-YE',
          'az-AZ',
          'be-BY',
          'bg-BG',
          'bs-BA',
          'ca-ES',
          'cs-CZ',
          'cy-GB',
          'da-DK',
          'de-AT',
          'de-CH',
          'de-DE',
          'de-LI',
          'de-LU',
          'el-GR',
          'en-AU',
          'en-BZ',
          'en-CA',
          'en-CB',
          'en-GB',
          'en-IE',
          'en-JM',
          'en-NZ',
          'en-PH',
          'en-TT',
          'en-ZA',
          'en-ZW',
          'es-AR',
          'es-BO',
          'es-CL',
          'es-CO',
          'es-CR',
          'es-DO',
          'es-EC',
          'es-ES',
          'es-GT',
          'es-HN',
          'es-MX',
          'es-NI',
          'es-PA',
          'es-PE',
          'es-PR',
          'es-PY',
          'es-SV',
          'es-UY',
          'es-VE',
          'et-EE',
          'eu-ES',
          'fa-IR',
          'fi-FI',
          'fo-FO',
          'fr-BE',
          'fr-CA',
          'fr-CH',
          'fr-FR',
          'fr-LU',
          'fr-MC',
          'gl-ES',
          'gu-IN',
          'he-IL',
          'hi-IN',
          'hr-BA',
          'hr-HR',
          'hu-HU',
          'hy-AM',
          'id-ID',
          'is-IS',
          'it-CH',
          'it-IT',
          'ja-JP',
          'ka-GE',
          'kk-KZ',
          'kn-IN',
          'ko-KR',
          'ky-KG',
          'lt-LT',
          'lv-LV',
          'mi-NZ',
          'mn-MN',
          'mr-IN',
          'ms-BN',
          'ms-MY',
          'mt-MT',
          'nl-BE',
          'nl-NL',
          'nn-NO',
          'ns-ZA',
          'pa-IN',
          'pl-PL',
          'ps-AR',
          'pt-BR',
          'pt-PT',
          'ro-RO',
          'ru-RU',
          'sa-IN',
          'sk-SK',
          'sl-SI',
          'sq-AL',
          'sr-BA',
          'sr-SP',
          'sv-FI',
          'sv-SE',
          'sw-KE',
          'ta-IN',
          'te-IN',
          'th-TH',
          'tl-PH',
          'tn-ZA',
          'tr-TR',
          'uk-UA',
          'ur-PK',
          'uz-UZ',
          'vi-VN',
          'zh-CN',
          'zh-HK',
          'zh-MO',
          'zh-SG',
          'zh-TW',
          'zu-ZA',
        ]),
        'en-US',
      ),
      v.description('Language culture'),
    ),
    input: v.pipe(v.string(), v.description('Source date and time')),
  }),
  v.metadata({ examples: [{ culture: 'en-GB', input: '03/10/2010 09:00:00' }] }),
)

export type InputDateTimeInfo = v.InferOutput<typeof InputDateTimeInfoSchema>

export const InputGenerateHashSchema = v.pipe(
  v.object({
    algorithm: v.pipe(
      v.picklist(['MD5', 'SHA1', 'SHA256', 'SHA384', 'SHA512']),
      v.description('Hash algorithm'),
    ),
    input: v.pipe(v.string(), v.description('Hash source string')),
  }),
  v.metadata({ examples: [{ algorithm: 'SHA256', source: 'text to hash' }] }),
)

export type InputGenerateHash = v.InferOutput<typeof InputGenerateHashSchema>

export const InputGenerateUniqueIDSchema = v.pipe(
  v.object({
    uppercase: v.pipe(
      v.union([v.literal(true), v.literal(false)]),
      v.description('All uppercase alpha characters'),
    ),
  }),
  v.metadata({ examples: [{ uppercase: true }] }),
)

export type InputGenerateUniqueID = v.InferOutput<typeof InputGenerateUniqueIDSchema>

export const InputJoinStringsSchema = v.pipe(
  v.object({
    input: v.pipe(v.array(v.string()), v.description('Collection of strings to be joined')),
    lower: v.pipe(
      v.union([v.literal(true), v.literal(false)]),
      v.description('Convert strings in collection to lowercase'),
    ),
    separator: v.pipe(v.string(), v.description('Separator character')),
    trim: v.pipe(
      v.union([v.literal(true), v.literal(false)]),
      v.description('Trim strings in collection'),
    ),
  }),
  v.metadata({
    examples: [{ input: ['The', 'brown', 'cow'], lower: true, separator: ';', trim: true }],
  }),
)

export type InputJoinStrings = v.InferOutput<typeof InputJoinStringsSchema>

export const InputJsonConversionCSVSchema = v.pipe(
  v.object({
    header: v.pipe(v.optional(v.boolean(), true), v.description('Include header row')),
    input: v.pipe(v.string(), v.description('JSON array object')),
    omit: v.optional(v.pipe(v.string(), v.description('Columns to omit (comma separated)'))),
    order: v.optional(v.pipe(v.string(), v.description('Column order (comma separated)'))),
  }),
  v.metadata({
    examples: [
      {
        header: true,
        input: [{ property1: 'value' }, { property2: 'value' }, { property3: 'value' }],
        omit: 'property1',
        order: 'property3,property2',
      },
    ],
  }),
)

export type InputJsonConversionCSV = v.InferOutput<typeof InputJsonConversionCSVSchema>

export const InputJsonConversionHTMLSchema = v.pipe(
  v.object({
    alternate: v.optional(v.pipe(v.string(), v.description('Alternate header row markup'))),
    attributes: v.optional(
      v.pipe(v.string(), v.description('Optional table attributes (single quoted values)')),
    ),
    header: v.pipe(v.optional(v.boolean(), true), v.description('Include header row')),
    input: v.pipe(v.string(), v.description('JSON array object')),
    omit: v.optional(v.pipe(v.string(), v.description('Columns to omit (comma separated)'))),
    order: v.optional(v.pipe(v.string(), v.description('Column order (comma separated)'))),
  }),
  v.metadata({
    examples: [
      {
        alternate: '<tr><th>Property 3</th><th>Property 2</th></tr>',
        attributes: "style='width:100%;text-align:center;'",
        header: false,
        input: [{ property1: 'value' }, { property2: 'value' }, { property3: 'value' }],
        omit: 'property1',
        order: 'property3,property2',
      },
    ],
  }),
)

export type InputJsonConversionHTML = v.InferOutput<typeof InputJsonConversionHTMLSchema>

export const InputJsonConversionXMLSchema = v.pipe(
  v.object({
    input: v.pipe(v.string(), v.description('JSON array object')),
    root: v.pipe(v.string(), v.description('Name of root node')),
  }),
  v.metadata({
    examples: [
      {
        input: '{"property1":"value","property2":"value","property3":"value"}',
        root: 'Properties',
      },
    ],
  }),
)

export type InputJsonConversionXML = v.InferOutput<typeof InputJsonConversionXMLSchema>

export const InputMarketIndexSchema = v.pipe(
  v.object({
    date: v.optional(
      v.pipe(v.string(), v.description('Date (yyyy-MM-dd, leave empty for last trading day)')),
    ),
    symbol: v.pipe(
      v.picklist([
        'DJA.INDX (Dow Jones Composite Average)',
        'DJI.INDX (Dow Jones Industrial Average)',
        'DJT.INDX (Dow Jones Transportation)',
        'DJUS.INDX (Dow Jones US)',
        'DXY.INDX (US Dollar Index)',
        'GDOW.INDX (Global Dow USD)',
        'NY.INDX (NYSE US 100 Index)',
        'NYA.INDX (NYSE Composite)',
        'IXIC.INDX (NASDAQ Composite)',
        'NDX.INDX (NASDAQ 100)',
        'GSPC.INDX (S&P 500)',
        'ES.INDX (S&P 500 Futures)',
        'MID.INDX (S&P Midcap 400)',
        'GPTSE.INDX (S&P TSX Composite Index [Canada])',
        'FTSE.INDX (FTSE 100 Index [UK])',
        'CDAXX.INDX (DAX Composite Index [Germany])',
        'GDAXI.INDX (DAX Index [Germany])',
        'HSCE.INDX (Hang Seng China Enterprise (CEI))',
        'HSI.INDX (Hang Seng Index [Hong Kong])',
        'N100.INDX (EuroNext 100)',
        'N225.INDX (Nikkei 225 Index)',
        'RTSI.INDX (RTSI Index [Russia])',
        'SSEC.INDX (Shanghai Composite)',
        'SSMI.INDX (Swiss Market Index)',
      ]),
      v.description('Market index'),
    ),
  }),
  v.metadata({ examples: [{ date: '2020-10-07T00:00:00.000Z', symbol: 'DJI.INDX' }] }),
)

export type InputMarketIndex = v.InferOutput<typeof InputMarketIndexSchema>

export const InputNumberRangeSchema = v.pipe(
  v.object({
    end: v.pipe(v.pipe(v.number(), v.minValue(0)), v.description('End of range')),
    start: v.pipe(v.pipe(v.number(), v.minValue(0)), v.description('Start of range')),
  }),
  v.metadata({ examples: [{ end: 1000000, start: 1 }] }),
)

export type InputNumberRange = v.InferOutput<typeof InputNumberRangeSchema>

export const InputQRCodeSchema = v.pipe(
  v.object({
    input: v.pipe(v.string(), v.description('Text value(s) (vertical bar delimited by type)')),
    payload: v.pipe(
      v.optional(
        v.picklist([
          'Plain Text (string)',
          'Bitcoin Payment (address|amount|label|message)',
          'Bookmark (url|title)',
          "Calendar Event (subject|description|location|start|end|allDayEvent['true' or 'false']|format ['universal' or 'iCal'])",
          'Geolocation (latitude|longitude)',
          'Mail (recipient|subject|message)',
          'Phone Number (string)',
          'SMS (number|message)',
          'URL (string)',
          "WiFi (ssid|password|authenticationMode ['WEP', 'WPA' or 'WPA2'])",
        ]),
        'Plain Text (string)',
      ),
      v.description('Payload type'),
    ),
  }),
  v.metadata({
    examples: [{ input: 'someone@example.com|Test message|This is a test.', payload: 'Mail' }],
  }),
)

export type InputQRCode = v.InferOutput<typeof InputQRCodeSchema>

export const InputRedactStringSchema = v.pipe(
  v.object({
    regex: v.optional(
      v.pipe(v.string(), v.description('Regular expression pattern for matching strings')),
    ),
    source: v.pipe(v.string(), v.description('String containing the complete text')),
    value: v.optional(v.pipe(v.string(), v.description('Individual string to redact'))),
    values: v.optional(
      v.pipe(v.array(v.string()), v.description('Collection of strings to redact')),
    ),
  }),
  v.metadata({
    examples: [
      {
        regex: '[A-Za-z]{5}',
        source: 'The brown cow',
        value: 'brown',
        values: ['The', 'brown', 'cow'],
      },
    ],
  }),
)

export type InputRedactString = v.InferOutput<typeof InputRedactStringSchema>

export const InputReplaceStringSchema = v.pipe(
  v.object({
    replacement: v.pipe(v.string(), v.description('Replacement text')),
    source: v.pipe(v.string(), v.description('String containing the text to be replaced')),
    value: v.pipe(v.string(), v.description('Text to replace')),
  }),
  v.metadata({ examples: [{ replacement: 'dog', source: 'The brown cow', value: 'cow' }] }),
)

export type InputReplaceString = v.InferOutput<typeof InputReplaceStringSchema>

export const InputSplitStringSchema = v.pipe(
  v.object({
    characters: v.pipe(
      v.string(),
      v.description('One or more characters that will be used to split the text'),
    ),
    input: v.pipe(v.string(), v.description('Text to split')),
  }),
  v.metadata({ examples: [{ characters: ',', input: 'The,brown,cow' }] }),
)

export type InputSplitString = v.InferOutput<typeof InputSplitStringSchema>

export const InputStockPricesSchema = v.pipe(
  v.object({
    date: v.optional(
      v.pipe(v.string(), v.description('Date (yyyy-MM-dd, leave empty for latest)')),
    ),
    exchange: v.optional(
      v.pipe(
        v.picklist([
          'XNYS (New York Stock Exchange)',
          'XNAS (NASDAQ Stock Exchange)',
          'XBRU (Euronext Brussels)',
          'XTSE (Toronto Stock Exchange)',
          'XCNQ (Candadian Securities Exchange)',
          'XSHG (Shanghai Stock Exchange)',
          'XCSE (Copenhagen Stock Exchange)',
          'XPAR (Euronext Paris)',
          'XFRA (Deutsche Borse)',
          'XHKG (Hong Kong Stock Exchange)',
          'XNSE (National Stock Exchange India)',
          'XTAE (Tel Aviv Stock Exchange)',
          'XNGO (Nagoya Stock Exchange)',
          'XFKA (Fukuoka Stock Exchange)',
          'XSAP (Sapporo Stock Exchange)',
          'XMEX (Mexican Stock Exchange)',
          'XNZE (New Zealand Stock Exchange)',
          'XLIS (Euronext Lisbon)',
          'MISX (Moscow Stock Exchange)',
          'XSES (Singapore Stock Exchange)',
          'XLON (London Stock Exchange)',
          'XASE (American Stock Exchange)',
          'XASX (Australia Stock Exchange)',
          'XDFM (Dubai Financial Market)',
          'XBKK (Stock Exchange of Thailand)',
          'XSWX (SIX Swiss Exchange)',
          'XSTO (Stockholm Stock Exchange)',
          'BMEX (Bolsas y Mercados Españoles)',
          'XJSE (Johannesburg Stock Exchange)',
        ]),
        v.description('Stock exchange'),
      ),
    ),
    symbols: v.pipe(v.string(), v.description('Stock ticker symbols (comma-separated, max 20)')),
  }),
  v.metadata({
    examples: [
      {
        date: '2020-10-07T00:00:00.000Z',
        exchange: 'XNYS (New York Stock Exchange)',
        symbols: 'MMM,CVX',
      },
    ],
  }),
)

export type InputStockPrices = v.InferOutput<typeof InputStockPricesSchema>

export const InputStringSchema = v.pipe(
  v.object({ source: v.pipe(v.string(), v.description('String variable or text value')) }),
  v.metadata({ examples: [{ source: 'The brown cow' }] }),
)

export type InputString = v.InferOutput<typeof InputStringSchema>

export const InputStringComparisonSchema = v.pipe(
  v.object({
    compare: v.pipe(v.string(), v.description('Comparison string')),
    input: v.pipe(v.string(), v.description('Original string')),
    lower: v.pipe(
      v.union([v.literal(true), v.literal(false)]),
      v.description('Convert strings to lowercase before comparison'),
    ),
    trim: v.pipe(
      v.union([v.literal(true), v.literal(false)]),
      v.description('Trim strings before comparison'),
    ),
  }),
  v.metadata({ examples: [{ compare: 'dog', input: 'Cow', lower: true, trim: true }] }),
)

export type InputStringComparison = v.InferOutput<typeof InputStringComparisonSchema>

export const InputStringContainsSchema = v.pipe(
  v.object({
    find: v.pipe(v.string(), v.description('Text to match')),
    input: v.pipe(v.string(), v.description('Text to search')),
    lower: v.pipe(
      v.union([v.literal(true), v.literal(false)]),
      v.description('Convert strings to lowercase'),
    ),
  }),
  v.metadata({ examples: [{ find: 'cow', input: 'The brown cow', lower: true }] }),
)

export type InputStringContains = v.InferOutput<typeof InputStringContainsSchema>

export const InputStringToFileSchema = v.pipe(
  v.object({
    extension: v.pipe(
      v.optional(v.picklist(['TXT', 'CSV', 'HTML', 'XML', 'CSS', 'JSON', 'JS']), 'TXT'),
      v.description('File extension'),
    ),
    filename: v.pipe(v.string(), v.description('Name of file (without extension)')),
    input: v.pipe(v.string(), v.description('Text string (body of file)')),
  }),
  v.metadata({ examples: [{ extension: 'TXT', filename: 'Test', input: 'This is a test.' }] }),
)

export type InputStringToFile = v.InferOutput<typeof InputStringToFileSchema>

export const InputTextToSpeechSchema = v.pipe(
  v.object({
    text: v.pipe(v.string(), v.description('Text to convert (10,000 characters max)')),
    type: v.pipe(
      v.optional(v.picklist(['PlainText', 'SSML']), 'PlainText'),
      v.description('Text or file type'),
    ),
    voice: v.pipe(
      v.optional(
        v.picklist([
          'ar-EG, Hoda (Female)',
          'ar-SA, Naayf (Male)',
          'bg-BG, Ivan (Male)',
          'ca-ES, Herena (Female)',
          'cs-CZ, Jakub (Male)',
          'da-DK, Helle (Female)',
          'de-AT, Michael (Male)',
          'de-CH, Karsten (Male)',
          'de-DE, Hedda (Female)',
          'de-DE, Stefan (Male)',
          'el-GR, Stefanos (Male)',
          'en-AU, Catherine (Female)',
          'en-AU, Hayley (Female)',
          'en-CA, Heather (Female)',
          'en-CA, Linda (Female)',
          'en-GB, George (Male)',
          'en-GB, Hazel (Female)',
          'en-GB, Susan (Female)',
          'en-IE, Sean (Male)',
          'en-IN, Heera (Female)',
          'en-IN, Priya (Female)',
          'en-IN, Ravi (Male)',
          'en-US, Aria (Female)',
          'en-US, Benjamin (Male)',
          'en-US, Guy (Male)',
          'en-US, Zira (Female)',
          'es-ES, Helena (Female)',
          'es-ES, Laura (Female)',
          'es-ES, Pablo (Male)',
          'es-MX, Hilda (Female)',
          'es-MX, Raul (Male)',
          'fi-FI, Heidi (Female)',
          'fr-CA, Caroline (Female)',
          'fr-CA, Harmonie (Female)',
          'fr-CH, Guillaume (Male)',
          'fr-FR, Hortense (Female)',
          'fr-FR, Julie (Female)',
          'fr-FR, Paul (Male)',
          'he-IL, Asaf (Male)',
          'hi-IN, Hemant (Male)',
          'hi-IN, Kalpana (Female)',
          'hr-HR, Matej (Male)',
          'hu-HU, Szabolcs (Male)',
          'id-ID, Andika (Male)',
          'it-IT, Cosimo (Male)',
          'it-IT, Lucia (Female)',
          'ja-JP, Ayumi (Female)',
          'ja-JP, Haruka (Female)',
          'ja-JP, Ichiro (Male)',
          'ko-KR, Heami (Female)',
          'ms-MY, Rizwan (Male)',
          'nb-NO, Hulda (Female)',
          'nl-NL, Hanna (Female)',
          'pl-PL, Paulina (Female)',
          'pt-BR, Daniel (Male)',
          'pt-BR, Heloisa (Female)',
          'pt-PT, Helia (Female)',
          'ro-RO, Andrei (Male)',
          'ru-RU, Ekaterina (Female)',
          'ru-RU, Irina (Female)',
          'ru-RU, Pavel (Male)',
          'sk-SK, Filip (Male)',
          'sl-SI, Lado (Male)',
          'sv-SE, Hedvig (Female)',
          'ta-IN, Valluvar (Male)',
          'te-IN, Chitra (Female)',
          'th-TH, Pattara (Male)',
          'tr-TR, Seda (Female)',
          'vi-VN, An (Male)',
          'zh-CN, Huihui (Female)',
          'zh-CN, Kangkang (Male)',
          'zh-CN, Yaoyao (Female)',
          'zh-HK, Danny (Male)',
          'zh-HK, Tracy (Female)',
          'zh-TW, HanHan (Female)',
          'zh-TW, Yating (Female)',
          'zh-TW, Zhiwei (Male)',
        ]),
        'en-US, Aria (Female)',
      ),
      v.description('Voice locale (must match language of input text)'),
    ),
  }),
  v.metadata({
    examples: [{ text: 'This is sample text.', type: 'PlainText', voice: 'en-US, Aria (Female)' }],
  }),
)

export type InputTextToSpeech = v.InferOutput<typeof InputTextToSpeechSchema>

export const InputTranslateStringSchema = v.pipe(
  v.object({
    input: v.pipe(v.string(), v.description('String containing the text to be translated')),
    language: v.pipe(
      v.picklist([
        'Arabic',
        'Chinese (Simplified)',
        'Czech',
        'Danish',
        'Dutch',
        'English',
        'Finnish',
        'French',
        'German',
        'Greek',
        'Hindi',
        'Hungarian',
        'Italian',
        'Japanese',
        'Klingon',
        'Korean',
        'Norweigan',
        'Polish',
        'Portuguese',
        'Russian',
        'Spanish',
        'Swedish',
        'Turkish',
        'Vietnamese',
        'Welsh',
      ]),
      v.description('Translation language'),
    ),
  }),
  v.metadata({ examples: [{ input: 'The brown cow', language: 'German' }] }),
)

export type InputTranslateString = v.InferOutput<typeof InputTranslateStringSchema>

export const InputTrimStringSchema = v.pipe(
  v.object({
    source: v.pipe(v.string(), v.description('String containing the text to be trimmed')),
    type: v.pipe(
      v.picklist(['Start', 'End', 'Both']),
      v.description('Type of white space to remove'),
    ),
  }),
  v.metadata({ examples: [{ source: '  The brown cow  ', type: 'Both' }] }),
)

export type InputTrimString = v.InferOutput<typeof InputTrimStringSchema>

export const InputVerifyHashSchema = v.pipe(
  v.object({
    algorithm: v.pipe(
      v.picklist(['MD5', 'SHA1', 'SHA256', 'SHA384', 'SHA512']),
      v.description('Hash algorithm'),
    ),
    hash: v.pipe(v.string(), v.description('Hashed result')),
    input: v.pipe(v.string(), v.description('Original source string')),
  }),
  v.metadata({
    examples: [
      {
        algorithm: 'SHA256',
        hash: 'a52b8248f023cebd33aeeddda695f60d2561c0c9',
        source: 'this is a really good test',
      },
    ],
  }),
)

export type InputVerifyHash = v.InferOutput<typeof InputVerifyHashSchema>

export const InputXmlConversionJSONSchema = v.pipe(
  v.object({ input: v.pipe(v.string(), v.description('XML string')) }),
  v.metadata({ examples: [{ input: '<properties><property1>value</property1></properties>' }] }),
)

export type InputXmlConversionJSON = v.InferOutput<typeof InputXmlConversionJSONSchema>

export const OutputBooleanSchema = v.pipe(
  v.partial(v.object({ result: v.pipe(v.boolean(), v.description('Result')) })),
  v.metadata({ examples: [{ result: true }] }),
)

export type OutputBoolean = v.InferOutput<typeof OutputBooleanSchema>

export const OutputCollectionNumberSchema = v.pipe(
  v.partial(
    v.object({
      item: v.pipe(v.number(), v.description('First Value')),
      items: v.pipe(v.array(v.number()), v.description('All Values')),
      status: v.pipe(v.boolean(), v.description('Success')),
    }),
  ),
  v.metadata({ examples: [{ item: 1.25, items: [1.25, 2.5, 3.75], status: false }] }),
)

export type OutputCollectionNumber = v.InferOutput<typeof OutputCollectionNumberSchema>

export const OutputCollectionResultSchema = v.pipe(
  v.partial(
    v.object({ result: v.pipe(v.array(v.string()), v.description('Modified collection result')) }),
  ),
  v.metadata({ examples: [{ result: ['a', 'b', 'c'] }] }),
)

export type OutputCollectionResult = v.InferOutput<typeof OutputCollectionResultSchema>

export const OutputCollectionStringSchema = v.pipe(
  v.partial(
    v.object({
      item: v.pipe(v.string(), v.description('First Value')),
      items: v.pipe(v.array(v.string()), v.description('All Values')),
      status: v.pipe(v.boolean(), v.description('Success')),
    }),
  ),
  v.metadata({ examples: [{ item: 'string', items: ['string'], status: false }] }),
)

export type OutputCollectionString = v.InferOutput<typeof OutputCollectionStringSchema>

export const OutputDateDifferenceSchema = v.pipe(
  v.partial(
    v.object({
      days: v.pipe(v.number(), v.description('Days')),
      hours: v.pipe(v.number(), v.description('Hours')),
      milliseconds: v.pipe(v.number(), v.description('Milliseconds')),
      minutes: v.pipe(v.number(), v.description('Minutes')),
      months: v.pipe(v.number(), v.description('Months')),
      ticks: v.pipe(v.number(), v.description('Ticks')),
      totalDays: v.pipe(v.number(), v.description('Total Days')),
      totalHours: v.pipe(v.number(), v.description('Total Hours')),
      totalMilliseconds: v.pipe(v.number(), v.description('Total Milliseconds')),
      totalMinutes: v.pipe(v.number(), v.description('Total Minutes')),
      totalMonths: v.pipe(v.number(), v.description('Total Months')),
      totalSeconds: v.pipe(v.number(), v.description('Total Seconds')),
      totalYears: v.pipe(v.number(), v.description('Total Years')),
      years: v.pipe(v.number(), v.description('Years')),
    }),
  ),
  v.metadata({
    examples: [
      {
        days: 14,
        hours: 1,
        milliseconds: 0,
        minutes: 50,
        months: 2,
        seconds: 30,
        ticks: 378498300000000,
        totalDays: 438.08,
        totalHours: 10513.84,
        totalMilliseconds: 37849830000,
        totalMinutes: 630830.5,
        totalMonths: 14.39,
        totalSeconds: 37849830,
        totalYears: 1.2,
        years: 1,
      },
    ],
  }),
)

export type OutputDateDifference = v.InferOutput<typeof OutputDateDifferenceSchema>

export const OutputDateInfoSchema = v.pipe(
  v.partial(
    v.object({
      DayOfWeek: v.pipe(v.number(), v.description('DayOfWeek')),
      DayOfYear: v.pipe(v.number(), v.description('DayOfYear')),
      MinutesInDay: v.pipe(v.number(), v.description('MinutesInDay')),
      SecondsInDay: v.pipe(v.number(), v.description('SecondsInDay')),
      Ticks: v.pipe(v.number(), v.description('Ticks')),
      WeekOfYear: v.pipe(v.number(), v.description('WeekOfYear')),
    }),
  ),
  v.metadata({
    examples: [
      {
        DayOfWeek: 2,
        DayOfYear: 25,
        MinutesInDay: 359,
        SecondsInDay: 1234,
        Ticks: 1234567890,
        WeekOfYear: 10,
      },
    ],
  }),
)

export type OutputDateInfo = v.InferOutput<typeof OutputDateInfoSchema>

export const OutputFileByteSchema = v.pipe(
  v.partial(
    v.object({
      result: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/),
        ),
        v.description('Result'),
      ),
    }),
  ),
  v.metadata({ examples: [{ result: 'Base64 encoded string (byte array)' }] }),
)

export type OutputFileByte = v.InferOutput<typeof OutputFileByteSchema>

export const OutputMarketIndexSchema = v.pipe(
  v.partial(
    v.object({
      adj_close: v.pipe(v.number(), v.description('Adjusted close value')),
      adj_high: v.pipe(v.number(), v.description('Adjusted high value')),
      adj_low: v.pipe(v.number(), v.description('Adjusted low value')),
      adj_open: v.pipe(v.number(), v.description('Adjusted open value')),
      adj_volume: v.pipe(v.number(), v.description('Adjusted trading volume')),
      close: v.pipe(v.number(), v.description('Close value')),
      date: v.pipe(v.string(), v.description('Date')),
      exchange: v.pipe(v.string(), v.description('Market exchange')),
      high: v.pipe(v.number(), v.description('High value')),
      low: v.pipe(v.number(), v.description('Low value')),
      open: v.pipe(v.number(), v.description('Open value')),
      symbol: v.pipe(v.string(), v.description('Index symbol')),
      volume: v.pipe(v.number(), v.description('Trading volume')),
    }),
  ),
  v.metadata({
    examples: [
      {
        adj_close: 72.7,
        adj_high: 74.32,
        adj_low: 72.245,
        adj_open: 73.84,
        adj_volume: 15151304,
        close: 72.7,
        date: '2020-10-07T00:00:00+0000',
        exchange: 'INDX',
        high: 74.32,
        low: 72.245,
        open: 73.84,
        symbol: 'DJI.INDX',
        volume: 15151304,
      },
    ],
  }),
)

export type OutputMarketIndex = v.InferOutput<typeof OutputMarketIndexSchema>

export const OutputMultiCollectionSchema = v.pipe(
  v.partial(
    v.object({
      result1: v.pipe(v.array(v.string()), v.description('First collection result')),
      result2: v.pipe(v.array(v.string()), v.description('Second collection result')),
    }),
  ),
  v.metadata({ examples: [{ result1: ['a', 'b', 'c'], result2: ['d', 'e', 'f'] }] }),
)

export type OutputMultiCollection = v.InferOutput<typeof OutputMultiCollectionSchema>

export const OutputNumberSchema = v.pipe(
  v.partial(v.object({ result: v.pipe(v.number(), v.description('Result')) })),
  v.metadata({ examples: [{ result: 1 }] }),
)

export type OutputNumber = v.InferOutput<typeof OutputNumberSchema>

export const OutputStockPriceSchema = v.pipe(
  v.partial(
    v.object({
      result: v.pipe(
        v.array(
          v.partial(
            v.object({
              close: v.pipe(v.number(), v.description('Close')),
              date: v.pipe(v.string(), v.description('Date')),
              exchange: v.pipe(v.string(), v.description('Stock exchange')),
              high: v.pipe(v.number(), v.description('High')),
              low: v.pipe(v.number(), v.description('Low')),
              open: v.pipe(v.number(), v.description('Open')),
              symbol: v.pipe(v.string(), v.description('Ticker symbol')),
              volume: v.pipe(v.number(), v.description('Volume')),
            }),
          ),
        ),
        v.description('Stock price information'),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        result: [
          {
            close: 72.7,
            date: '2020-10-07T00:00:00+0000',
            exchange: 'XNYS',
            high: 74.32,
            last: 72.3,
            low: 72.245,
            open: 73.84,
            symbol: 'CVX',
            volume: 15151304,
          },
        ],
      },
    ],
  }),
)

export type OutputStockPrice = v.InferOutput<typeof OutputStockPriceSchema>

export const OutputStringSchema = v.pipe(
  v.partial(v.object({ result: v.pipe(v.string(), v.description('Result')) })),
  v.metadata({ examples: [{ result: 'string' }] }),
)

export type OutputString = v.InferOutput<typeof OutputStringSchema>

export const OutputStringArraySchema = v.pipe(
  v.partial(v.object({ data: v.pipe(v.array(v.string()), v.description('data')) })),
  v.metadata({ examples: [{ data: ['string'] }] }),
)

export type OutputStringArray = v.InferOutput<typeof OutputStringArraySchema>

export const ApiKeyHeaderSecurityScheme = { in: 'header', name: 'X-IBM-Client-Id', type: 'apiKey' }

export const postAddToCollectionHandler = defineHandler({
  json: InputCollectionModifySchema,
  response: OutputCollectionResultSchema,
})

export const postCSVtoJSONHandler = defineHandler({
  json: InputCsvConversionJSONSchema,
  response: OutputStringSchema,
})

export const postCalculateAbsoluteHandler = defineHandler({
  json: InputCalculateNumberSchema,
  response: OutputNumberSchema,
})

export const postCalculateAdditionHandler = defineHandler({
  json: InputCalculateNumbersSchema,
  response: OutputNumberSchema,
})

export const postCalculateAverageHandler = defineHandler({
  json: InputCalculateSeriesSchema,
  response: OutputNumberSchema,
})

export const postCalculateCosineHandler = defineHandler({
  json: InputCalculateNumberSchema,
  response: OutputNumberSchema,
})

export const postCalculateDivisionHandler = defineHandler({
  json: InputCalculateNumbersSchema,
  response: OutputNumberSchema,
})

export const postCalculateLogarithmHandler = defineHandler({
  json: InputCalculateNumberSchema,
  response: OutputNumberSchema,
})

export const postCalculateMedianHandler = defineHandler({
  json: InputCalculateSeriesSchema,
  response: OutputNumberSchema,
})

export const postCalculateMinMaxHandler = defineHandler({
  json: InputCalculateMinMaxSchema,
  response: OutputNumberSchema,
})

export const postCalculateModuloHandler = defineHandler({
  json: InputCalculateNumbersSchema,
  response: OutputNumberSchema,
})

export const postCalculateMultiplicationHandler = defineHandler({
  json: InputCalculateNumbersSchema,
  response: OutputNumberSchema,
})

export const postCalculateNthRootHandler = defineHandler({
  json: InputCalculateNumbersSchema,
  response: OutputNumberSchema,
})

export const postCalculatePowerHandler = defineHandler({
  json: InputCalculatePowerSchema,
  response: OutputNumberSchema,
})

export const postCalculateSineHandler = defineHandler({
  json: InputCalculateNumberSchema,
  response: OutputNumberSchema,
})

export const postCalculateSquareRootHandler = defineHandler({
  json: InputCalculateNumberSchema,
  response: OutputNumberSchema,
})

export const postCalculateSubtractionHandler = defineHandler({
  json: InputCalculateNumbersSchema,
  response: OutputNumberSchema,
})

export const postCalculateSumHandler = defineHandler({
  json: InputCalculateSeriesSchema,
  response: OutputNumberSchema,
})

export const postCalculateTangentHandler = defineHandler({
  json: InputCalculateNumberSchema,
  response: OutputNumberSchema,
})

export const postCalculateVarianceHandler = defineHandler({
  json: InputCalculateSeriesSchema,
  response: OutputNumberSchema,
})

export const postCollectionContainsNumberHandler = defineHandler({
  json: InputCollectionSearchNumericSchema,
  response: OutputCollectionNumberSchema,
})

export const postCollectionContainsStringHandler = defineHandler({
  json: InputCollectionSearchSchema,
  response: OutputCollectionStringSchema,
})

export const postCollectionEndsWithStringHandler = defineHandler({
  json: InputCollectionSearchSchema,
  response: OutputCollectionStringSchema,
})

export const postCollectionStartsWithStringHandler = defineHandler({
  json: InputCollectionSearchSchema,
  response: OutputCollectionStringSchema,
})

export const postCollectionToJSONHandler = defineHandler({
  json: InputCollectionConversionSchema,
  response: OutputStringSchema,
})

export const postCollectionToXMLHandler = defineHandler({
  json: InputCollectionConversionXMLSchema,
  response: OutputStringSchema,
})

export const postCompareStringsHandler = defineHandler({
  json: InputStringComparisonSchema,
  response: OutputStringSchema,
})

export const postContainsStringHandler = defineHandler({
  json: InputStringContainsSchema,
  response: OutputStringSchema,
})

export const postConvertAngleHandler = defineHandler({
  json: InputConvertAngleSchema,
  response: OutputNumberSchema,
})

export const postConvertAreaHandler = defineHandler({
  json: InputConvertAreaSchema,
  response: OutputNumberSchema,
})

export const postConvertCaseHandler = defineHandler({
  json: InputCaseConversionSchema,
  response: OutputStringSchema,
})

export const postConvertCurrencyHandler = defineHandler({
  json: InputCurrencyConversionSchema,
  response: OutputNumberSchema,
})

export const postConvertDistanceHandler = defineHandler({
  json: InputConvertDistanceSchema,
  response: OutputNumberSchema,
})

export const postConvertDurationHandler = defineHandler({
  json: InputConvertDurationSchema,
  response: OutputNumberSchema,
})

export const postConvertEnergyHandler = defineHandler({
  json: InputConvertEnergySchema,
  response: OutputNumberSchema,
})

export const postConvertImageHandler = defineHandler({
  form: v.object({
    file: v.pipe(v.file(), v.description('Source image file')),
    format: v.pipe(
      v.optional(v.picklist(['PNG', 'JPG', 'GIF', 'BMP', 'TIF']), 'PNG'),
      v.description('Output file format'),
    ),
  }),
})

export const postConvertPowerHandler = defineHandler({
  json: InputConvertPowerSchema,
  response: OutputNumberSchema,
})

export const postConvertSpeedHandler = defineHandler({
  json: InputConvertSpeedSchema,
  response: OutputNumberSchema,
})

export const postConvertTemperatureHandler = defineHandler({
  json: InputConvertTemperatureSchema,
  response: OutputNumberSchema,
})

export const postConvertVolumeHandler = defineHandler({
  json: InputConvertVolumeSchema,
  response: OutputNumberSchema,
})

export const postConvertWeightHandler = defineHandler({
  json: InputConvertWeightSchema,
  response: OutputNumberSchema,
})

export const postCountCollectionHandler = defineHandler({
  json: InputCollectionCountSchema,
  response: OutputNumberSchema,
})

export const postCropImageHandler = defineHandler({
  form: v.object({
    Height: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.description('Height (Y-axis down, negative to reverse)'),
    ),
    Width: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.description('Width (X-axis right, negative to reverse)'),
    ),
    file: v.pipe(v.file(), v.description('Source image file')),
    position: v.pipe(
      v.optional(
        v.picklist([
          'TopLeft',
          'TopCenter',
          'TopRight',
          'MiddleLeft',
          'MiddleCenter',
          'MiddleRight',
          'BottomLeft',
          'BottomCenter',
          'BottomRight',
        ]),
        'TopLeft',
      ),
      v.description('Crop start position (use negative values to reverse crop area)'),
    ),
  }),
})

export const postDateTimeDifferenceHandler = defineHandler({
  json: InputDateTimeDifferenceSchema,
  response: OutputDateDifferenceSchema,
})

export const postDateTimeInfoHandler = defineHandler({
  json: InputDateTimeInfoSchema,
  response: OutputDateInfoSchema,
})

export const postDecodeStringHandler = defineHandler({
  json: v.pipe(
    v.object({
      source: v.pipe(v.string(), v.description('Encoded string variable or text value')),
    }),
    v.metadata({ examples: [{ source: 'VGhlIGJyb3duIGNvdw==' }] }),
  ),
  response: OutputStringSchema,
})

export const postEncodeStringHandler = defineHandler({
  json: InputStringSchema,
  response: OutputStringSchema,
})

export const postFileToStringHandler = defineHandler({
  form: v.object({ file: v.pipe(v.file(), v.description('Source file (10MB limit)')) }),
  response: OutputStringSchema,
})

export const postFilterCollectionHandler = defineHandler({
  json: InputCollectionFilterSchema,
  response: OutputCollectionResultSchema,
})

export const postFlipImageHandler = defineHandler({
  form: v.object({
    file: v.pipe(v.file(), v.description('Source image file')),
    orientation: v.pipe(
      v.optional(v.picklist(['Horizontal', 'Vertical']), 'Horizontal'),
      v.description('Horizontal or Vertical'),
    ),
  }),
})

export const postFormatCurrencyHandler = defineHandler({
  json: InputCurrencyFormatSchema,
  response: OutputStringSchema,
})

export const postFormatDateTimeHandler = defineHandler({
  json: InputDateTimeFormatSchema,
  response: OutputStringSchema,
})

export const postGenerateGuidHandler = defineHandler({
  json: InputGenerateUniqueIDSchema,
  response: OutputStringSchema,
})

export const postGenerateHashHandler = defineHandler({
  json: InputGenerateHashSchema,
  response: OutputStringSchema,
})

export const postGenerateQRCodeHandler = defineHandler({ json: InputQRCodeSchema })

export const postJSONtoCSVHandler = defineHandler({
  json: InputJsonConversionCSVSchema,
  response: OutputStringSchema,
})

export const postJSONtoHTMLHandler = defineHandler({
  json: InputJsonConversionHTMLSchema,
  response: OutputStringSchema,
})

export const postJSONtoXMLHandler = defineHandler({
  json: InputJsonConversionXMLSchema,
  response: OutputStringSchema,
})

export const postJoinStringsHandler = defineHandler({
  json: InputJoinStringsSchema,
  response: OutputStringSchema,
})

export const postMarketIndexHandler = defineHandler({
  json: InputMarketIndexSchema,
  response: OutputMarketIndexSchema,
})

export const postQueryJSONHandler = defineHandler({
  json: InputDataQuerySchema,
  response: OutputStringSchema,
})

export const postQueryXMLHandler = defineHandler({
  json: InputDataQuerySchema,
  response: OutputStringSchema,
})

export const postRandomNumberHandler = defineHandler({
  json: InputNumberRangeSchema,
  response: OutputNumberSchema,
})

export const postRedactStringHandler = defineHandler({
  json: InputRedactStringSchema,
  response: OutputStringSchema,
})

export const postRemoveFromCollectionHandler = defineHandler({
  json: InputCollectionModifySchema,
  response: OutputCollectionResultSchema,
})

export const postReplaceStringHandler = defineHandler({
  json: InputReplaceStringSchema,
  response: OutputStringSchema,
})

export const postReplaceValuesInCollectionHandler = defineHandler({
  json: InputCollectionReplaceSchema,
  response: OutputCollectionResultSchema,
})

export const postResizeImageHandler = defineHandler({
  form: v.object({
    algorithm: v.pipe(
      v.optional(
        v.picklist([
          'Bicubic (default)',
          'Bilinear',
          'Cubic (Box)',
          'Cubic (Catmull-Rom)',
          'Cubic (Hermite)',
          'Cubic (Spline)',
          'Nearest Neighbor',
          'Sinc (Lanczos2)',
          'Sinc (Lanczos3)',
          'Sinc (Lanczos5)',
          'Sinc (Lanczos8)',
          'Robidoux',
          'Robidoux Sharp',
        ]),
        'Bicubic (default)',
      ),
      v.description('Optimize output quality of the target image'),
    ),
    file: v.pipe(v.file(), v.description('Source image file')),
    height: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Image height (pixels or percent)'),
      ),
    ),
    units: v.pipe(
      v.optional(v.picklist(['Pixels', 'Percent']), 'Pixels'),
      v.description('Image adjustment units'),
    ),
    width: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Image width (pixels or percent)'),
      ),
    ),
  }),
})

export const postRotateImageHandler = defineHandler({
  form: v.object({
    degrees: v.pipe(v.string(), v.description('Number of degrees')),
    file: v.pipe(v.file(), v.description('Source image file')),
  }),
})

export const postRoundNumberHandler = defineHandler({
  json: InputCalculateNumberSchema,
  response: OutputNumberSchema,
})

export const postShortenLinkHandler = defineHandler({
  json: v.pipe(
    v.object({ source: v.pipe(v.string(), v.description('String variable or text value')) }),
    v.metadata({
      examples: [{ source: 'http://www.somewebsite.com/path1/path2?query1=value&query2=value' }],
    }),
  ),
  response: OutputStringSchema,
})

export const postSortCollectionHandler = defineHandler({
  json: InputCollectionSortSchema,
  response: OutputCollectionResultSchema,
})

export const postSpeechToTextHandler = defineHandler({
  form: v.object({
    file: v.pipe(v.file(), v.description('Source audio file (WAV, MP3, AAC, M4A)')),
    language: v.pipe(
      v.optional(
        v.picklist([
          'Arabic (Bahrain)',
          'Arabic (Egypt)',
          'Arabic (Iraq)',
          'Arabic (Jordan)',
          'Arabic (Kuwait)',
          'Arabic (Lebanon)',
          'Arabic (Oman)',
          'Arabic (Qatar)',
          'Arabic (Saudi Arabia)',
          'Arabic (Syria)',
          'Arabic (United Arab Emirates)',
          'Bulgarian (Bulgaria)',
          'Catalan (Spain)',
          'Chinese (Cantonese, Traditional)',
          'Chinese (Mandarin, Simplified)',
          'Chinese (Taiwanese Mandarin)',
          'Croatian (Croatia)',
          'Czech (Czech Republic)',
          'Danish (Denmark)',
          'Dutch (Netherlands)',
          'English (Australia)',
          'English (Canada)',
          'English (Hong Kong)',
          'English (India)',
          'English (Ireland)',
          'English (New Zealand)',
          'English (Philippines)',
          'English (Singapore)',
          'English (South Africa)',
          'English (United Kingdom)',
          'English (United States)',
          'Estonian(Estonia)',
          'Finnish (Finland)',
          'French (Canada)',
          'French (France)',
          'German (Germany)',
          'Greek (Greece)',
          'Gujarati (Indian)',
          'Hindi (India)',
          'Hungarian (Hungary)',
          'Irish(Ireland)',
          'Italian (Italy)',
          'Japanese (Japan)',
          'Korean (Korea)',
          'Latvian (Latvia)',
          'Lithuanian (Lithuania)',
          'Maltese(Malta)',
          'Marathi (India)',
          'Norwegian (Norway)',
          'Polish (Poland)',
          'Portuguese (Brazil)',
          'Portuguese (Portugal)',
          'Romanian (Romania)',
          'Russian (Russia)',
          'Slovak (Slovakia)',
          'Slovenian (Slovenia)',
          'Spanish (Argentina)',
          'Spanish (Bolivia)',
          'Spanish (Chile)',
          'Spanish (Colombia)',
          'Spanish (Costa Rica)',
          'Spanish (Cuba)',
          'Spanish (Dominican Republic)',
          'Spanish (Ecuador)',
          'Spanish (El Salvador)',
          'Spanish (Guatemala)',
          'Spanish (Honduras)',
          'Spanish (Mexico)',
          'Spanish (Nicaragua)',
          'Spanish (Panama)',
          'Spanish (Paraguay)',
          'Spanish (Peru)',
          'Spanish (Puerto Rico)',
          'Spanish (Spain)',
          'Spanish (Uruguay)',
          'Spanish (USA)',
          'Spanish (Venezuela)',
          'Swedish (Sweden)',
          'Tamil (India)',
          'Telugu (India)',
          'Thai (Thailand)',
          'Turkish (Turkey)',
        ]),
        'English (United States)',
      ),
      v.description('Language of audio input'),
    ),
  }),
  response: OutputStringSchema,
})

export const postSplitCollectionHandler = defineHandler({
  json: InputCollectionSplitSchema,
  response: OutputMultiCollectionSchema,
})

export const postSplitStringHandler = defineHandler({
  json: InputSplitStringSchema,
  response: OutputStringArraySchema,
})

export const postStandardDeviationHandler = defineHandler({
  json: InputCalculateSeriesSchema,
  response: OutputNumberSchema,
})

export const postStockPricesHandler = defineHandler({
  json: InputStockPricesSchema,
  response: OutputStockPriceSchema,
})

export const postStringToFileHandler = defineHandler({
  json: InputStringToFileSchema,
  response: v.file(),
})

export const postTextToSpeechHandler = defineHandler({ json: InputTextToSpeechSchema })

export const postTranslateStringHandler = defineHandler({
  json: InputTranslateStringSchema,
  response: OutputStringSchema,
})

export const postTrimStringHandler = defineHandler({
  json: InputTrimStringSchema,
  response: OutputStringSchema,
})

export const postURLDecodeHandler = defineHandler({
  json: v.pipe(
    v.object({
      source: v.pipe(v.string(), v.description('Encoded string variable or text value')),
    }),
    v.metadata({ examples: [{ source: 'The%20brown%20cow' }] }),
  ),
  response: OutputStringSchema,
})

export const postURLEncodeHandler = defineHandler({
  json: InputStringSchema,
  response: OutputStringSchema,
})

export const postValidateEmailHandler = defineHandler({
  json: v.pipe(
    v.object({ source: v.pipe(v.string(), v.description('String variable or text value')) }),
    v.metadata({ examples: [{ source: 'some user @ bademail-com' }] }),
  ),
  response: OutputStringSchema,
})

export const postVerifyHashHandler = defineHandler({
  json: InputVerifyHashSchema,
  response: OutputBooleanSchema,
})

export const postWatermarkImageHandler = defineHandler({
  form: v.object({
    color: v.pipe(v.optional(v.string(), '000000'), v.description('Text color hex value')),
    file: v.pipe(v.file(), v.description('Source image file')),
    font: v.pipe(
      v.optional(
        v.picklist([
          'Arial',
          'Arial Black',
          'Arial Narrow',
          'Book Antiqua',
          'Britannic Bold',
          'Brush Script MT',
          'Calisto MT',
          'Century Gothic',
          'Century Schoolbook',
          'Colonna MT',
          'Comic Sans MS',
          'Cooper Black',
          'Copperplate Gothic Bold',
          'Copperplate Gothic Light',
          'Courier New',
          'Edwardian Script ITC',
          'Engravers MT',
          'Franklin Gothic Demi',
          'Franklin Gothic Heavy',
          'Franklin Gothic Medium',
          'Garamond',
          'Georgia',
          'Gill Sans MT',
          'Gill Sans MT Condensed',
          'Gill Sans Ultra Bold',
          'Gill Sans Ultra Bold Condensed',
          'Goudy Old Style',
          'Haettenschweiler',
          'Holidays MT',
          'Impact',
          'Lucida Calligraphy',
          'Lucida Console',
          'Lucida Handwriting',
          'Lucida Sans Typewriter',
          'Lucida Sans Unicode',
          'Marlett',
          'Microsoft Sans Serif',
          'MS Outlook',
          'Palace Script MT',
          'Palatino Linotype',
          'Papyrus',
          'Playbill',
          'Rockwell',
          'Rockwell Condensed',
          'Rockwell Extra Bold',
          'Script MT Bold',
          'Stencil',
          'Symbol',
          'Tahoma',
          'Times New Roman',
          'Trebuchet MS',
          'Verdana',
          'Vivaldi',
          'Webdings',
          'Wingdings 1',
          'Wingdings 2',
          'Wingdings 3',
        ]),
        'Arial',
      ),
      v.description('Text font'),
    ),
    horizontal: v.pipe(
      v.optional(v.picklist(['Left', 'Center', 'Right']), 'Center'),
      v.description('Horizontal alignment'),
    ),
    size: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.description('Font size (points)'),
    ),
    text: v.pipe(v.string(), v.description('Watermark text')),
    vertical: v.pipe(
      v.optional(v.picklist(['Top', 'Center', 'Bottom']), 'Center'),
      v.description('Vertical alignment'),
    ),
  }),
})

export const postWorldTimeHandler = defineHandler({
  json: InputDateTimeConversionSchema,
  response: OutputStringSchema,
})

export const postXMLtoJSONHandler = defineHandler({
  json: InputXmlConversionJSONSchema,
  response: OutputStringSchema,
})
