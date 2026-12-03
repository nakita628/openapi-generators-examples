import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const InputCalculateMinMaxSchema = z
  .object({
    input: z.array(z.number()).meta({ description: 'Colllection of values to calculate' }),
    type: z
      .enum(['Minimum', 'Maximum'])
      .default('Minimum')
      .meta({ description: 'Minimum or Maximum' }),
  })
  .meta({ examples: [{ input: [1, 2, 3, 4, 5], type: 'Minimum' }] })

export type InputCalculateMinMax = z.infer<typeof InputCalculateMinMaxSchema>

export const InputCalculateNumberSchema = z
  .object({
    decimals: z.number().min(0).meta({ description: 'Round to number of decimal places' }),
    input: z.number().meta({ description: 'Numeric value to calculate' }),
  })
  .meta({ examples: [{ decimals: 2, input: 0.195928 }] })

export type InputCalculateNumber = z.infer<typeof InputCalculateNumberSchema>

export const InputCalculateNumbersSchema = z
  .object({
    decimals: z.number().min(0).meta({ description: 'Round to number of decimal places' }),
    input: z.number().meta({ description: 'Numeric value' }),
    value: z.number().meta({ description: 'Addend, subtrahend, factor, divisor or radicand' }),
  })
  .meta({ examples: [{ decimals: 2, input: 4, value: 2 }] })

export type InputCalculateNumbers = z.infer<typeof InputCalculateNumbersSchema>

export const InputCalculatePowerSchema = z
  .object({
    decimals: z.number().min(0).meta({ description: 'Round to number of decimal places' }),
    input: z.number().meta({ description: 'Number to raise' }),
    power: z.number().meta({ description: 'Power' }),
  })
  .meta({ examples: [{ decimals: 2, input: 5.53, power: 4 }] })

export type InputCalculatePower = z.infer<typeof InputCalculatePowerSchema>

export const InputCalculateSeriesSchema = z
  .object({
    decimals: z.number().min(0).meta({ description: 'Round to number of decimal places' }),
    input: z.array(z.number()).meta({ description: 'Colllection of values to calculate' }),
  })
  .meta({ examples: [{ decimals: 2, input: [1, 2, 3, 4, 5] }] })

export type InputCalculateSeries = z.infer<typeof InputCalculateSeriesSchema>

export const InputCaseConversionSchema = z
  .object({
    alphacase: z
      .enum(['Upper', 'Lower', 'Title'])
      .meta({ description: 'Case of conversion result' }),
    input: z.string().meta({ description: 'String containing the text to convert' }),
  })
  .meta({ examples: [{ alphacase: 'Upper', input: 'the brown cow' }] })

export type InputCaseConversion = z.infer<typeof InputCaseConversionSchema>

export const InputCollectionConversionSchema = z
  .object({
    input: z.array(z.string()).meta({ description: 'Collection containing strings to convert' }),
    name: z.string().meta({ description: 'Collection name' }),
  })
  .meta({ examples: [{ input: ['a', 'b', 'c', 'd', 'e'], name: 'Items' }] })

export type InputCollectionConversion = z.infer<typeof InputCollectionConversionSchema>

export const InputCollectionConversionXMLSchema = z
  .object({
    child: z.string().meta({ description: 'Name of child XML node(s)' }),
    input: z.array(z.string()).meta({ description: 'Collection containing strings to convert' }),
    root: z.string().meta({ description: 'Name of root XML node' }),
  })
  .meta({ examples: [{ child: 'Item', input: ['a', 'b', 'c', 'd', 'e'], root: 'Items' }] })

export type InputCollectionConversionXML = z.infer<typeof InputCollectionConversionXMLSchema>

export const InputCollectionCountSchema = z
  .object({ input: z.array(z.string()).meta({ description: 'Collection of items to count' }) })
  .meta({ examples: [{ input: ['a', 'd', 'c', 'b', 'e'] }] })

export type InputCollectionCount = z.infer<typeof InputCollectionCountSchema>

export const InputCollectionFilterSchema = z
  .object({
    input: z.array(z.string()).meta({ description: 'Collection of strings to filter' }),
    keywords: z.string().meta({ description: 'Keywords (separate multiple values with commas)' }),
    match: z.enum(['Any', 'All', 'None']).default('Any').meta({ description: 'Match type' }),
  })
  .meta({
    examples: [
      { input: ['the cow', 'jumped over', 'the moon'], keywords: 'cow,moon', match: 'Any' },
    ],
  })

export type InputCollectionFilter = z.infer<typeof InputCollectionFilterSchema>

export const InputCollectionModifySchema = z
  .object({
    index: z
      .string()
      .meta({
        description: 'Index position for operation (leave blank to specify end of collection)',
      })
      .exactOptional(),
    input: z.array(z.string()).meta({ description: 'Collection of values or objects to modify' }),
    item: z
      .string()
      .meta({ description: 'Item (for multiple items, leave blank and use Items)' })
      .exactOptional(),
    items: z
      .array(z.string())
      .meta({ description: 'Items (Collection, for a single item leave blank and use Item)' })
      .exactOptional(),
  })
  .meta({ examples: [{ index: '0', input: ['a', 'b', 'c'], item: 'd', items: '' }] })

export type InputCollectionModify = z.infer<typeof InputCollectionModifySchema>

export const InputCollectionReplaceSchema = z
  .object({
    ignoreCase: z
      .union([z.literal(true), z.literal(false)])
      .default(true)
      .meta({ description: 'Ignore case' }),
    input: z.array(z.string()).meta({ description: 'Collection of strings' }),
    match: z.string().meta({ description: 'Match value' }),
    replacement: z.string().meta({ description: 'Replacement value' }),
  })
  .meta({
    examples: [
      {
        ignoreCase: true,
        input: ['the brown cow', 'jumped over', 'the brown dog'],
        match: 'Brown',
        replacement: 'spotted',
      },
    ],
  })

export type InputCollectionReplace = z.infer<typeof InputCollectionReplaceSchema>

export const InputCollectionSearchSchema = z
  .object({
    ignorecase: z
      .union([z.literal(true), z.literal(false)])
      .meta({ description: 'Ignore case when performing comparison' })
      .exactOptional(),
    input: z.array(z.string()).meta({ description: 'Collection of strings to search' }),
    match: z.string().meta({ description: 'Text to match' }),
    trim: z
      .union([z.literal(true), z.literal(false)])
      .meta({ description: 'Trim white space from comparison string' })
      .exactOptional(),
  })
  .meta({
    examples: [{ ignorecase: true, input: ['the', 'brown', 'cow '], match: 'cow', trim: true }],
  })

export type InputCollectionSearch = z.infer<typeof InputCollectionSearchSchema>

export const InputCollectionSearchNumericSchema = z
  .object({
    input: z.array(z.number()).meta({ description: 'Collection of strings to search' }),
    match: z.number().meta({ description: 'Number to match' }),
    type: z
      .enum(['Integer', 'Decimal'])
      .default('Integer')
      .meta({ description: 'Type of number - integer or decimal' })
      .exactOptional(),
  })
  .meta({
    examples: [
      { input: [1.25, 10.5, 20.75, 51.25, 119.6, 301.25], match: '1.25,', type: 'Decimal' },
    ],
  })

export type InputCollectionSearchNumeric = z.infer<typeof InputCollectionSearchNumericSchema>

export const InputCollectionSortSchema = z
  .object({
    input: z.array(z.string()).meta({ description: 'Collection of strings to sort' }),
    order: z
      .enum(['Ascending', 'Descending'])
      .default('Ascending')
      .meta({ description: 'Sort order' }),
  })
  .meta({ examples: [{ input: ['a', 'd', 'c', 'b', 'e'], order: 'Ascending' }] })

export type InputCollectionSort = z.infer<typeof InputCollectionSortSchema>

export const InputCollectionSplitSchema = z
  .object({
    index: z
      .string()
      .meta({ description: 'Index location to split (leave empty to use Match value)' })
      .exactOptional(),
    input: z.array(z.string()).meta({ description: 'Collection of items to split' }),
    match: z
      .string()
      .meta({
        description: 'String to match (explicit, case-insensitive, leave empty to use Index)',
      })
      .exactOptional(),
  })
  .meta({
    examples: [{ index: '', input: ['the cow', 'jumped over', 'the moon'], match: 'jumped over' }],
  })

export type InputCollectionSplit = z.infer<typeof InputCollectionSplitSchema>

export const InputConvertAngleSchema = z
  .object({
    input: z.number(),
    source: z.enum([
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
    target: z.enum([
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
  })
  .meta({ examples: [{ input: 16.036844, source: 'Arcminute', target: 'Arcsecond' }] })

export type InputConvertAngle = z.infer<typeof InputConvertAngleSchema>

export const InputConvertAreaSchema = z
  .object({
    input: z.number(),
    source: z.enum([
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
    target: z.enum([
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
  })
  .meta({ examples: [{ input: 0.416714, source: 'Acre', target: 'SquareFoot' }] })

export type InputConvertArea = z.infer<typeof InputConvertAreaSchema>

export const InputConvertDistanceSchema = z
  .object({
    input: z.number(),
    source: z.enum([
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
    target: z.enum([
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
  })
  .meta({ examples: [{ input: 0.525505, source: 'Meter', target: 'Foot' }] })

export type InputConvertDistance = z.infer<typeof InputConvertDistanceSchema>

export const InputConvertDurationSchema = z
  .object({
    input: z.number(),
    source: z.enum([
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
    target: z.enum([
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
  })
  .meta({ examples: [{ input: 0.66375, source: 'Day', target: 'Hour' }] })

export type InputConvertDuration = z.infer<typeof InputConvertDurationSchema>

export const InputConvertEnergySchema = z
  .object({
    input: z.number(),
    source: z.enum([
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
    target: z.enum([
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
  })
  .meta({ examples: [{ input: 0.397155, source: 'Calorie', target: 'Joule' }] })

export type InputConvertEnergy = z.infer<typeof InputConvertEnergySchema>

export const InputConvertPowerSchema = z
  .object({
    input: z.number(),
    source: z.enum([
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
    target: z.enum([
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
  })
  .meta({ examples: [{ input: 0.866107, source: 'Gigawatt', target: 'Kilowatt' }] })

export type InputConvertPower = z.infer<typeof InputConvertPowerSchema>

export const InputConvertSpeedSchema = z
  .object({
    input: z.number(),
    source: z.enum([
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
    target: z.enum([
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
  })
  .meta({ examples: [{ input: 0.278054, source: 'Knot', target: 'MilePerHour' }] })

export type InputConvertSpeed = z.infer<typeof InputConvertSpeedSchema>

export const InputConvertTemperatureSchema = z
  .object({
    input: z.number(),
    source: z.enum(['Celsius', 'Fahrenheit', 'Newton', 'Kelvin']),
    target: z.enum(['Celsius', 'Fahrenheit', 'Newton', 'Kelvin']),
  })
  .meta({ examples: [{ input: 10, source: 'Celsius', target: 'Fahrenheit' }] })

export type InputConvertTemperature = z.infer<typeof InputConvertTemperatureSchema>

export const InputConvertVolumeSchema = z
  .object({
    input: z.number(),
    source: z.enum([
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
    target: z.enum([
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
  })
  .meta({ examples: [{ input: 1.5, source: 'CubicFoot', target: 'CubicMeter' }] })

export type InputConvertVolume = z.infer<typeof InputConvertVolumeSchema>

export const InputConvertWeightSchema = z
  .object({
    input: z.number(),
    source: z.enum([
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
    target: z.enum([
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
  })
  .meta({ examples: [{ input: 5.7, source: 'Gram', target: 'Ounce' }] })

export type InputConvertWeight = z.infer<typeof InputConvertWeightSchema>

export const InputCsvConversionJSONSchema = z
  .object({
    header: z.boolean().default(true).meta({ description: 'Include header row' }),
    input: z.string().meta({ description: 'CSV string' }),
  })
  .meta({
    examples: [
      {
        header: true,
        input: 'Property1,Property2,Property3\r\nvalue,value,value\r\nvalue,value,value',
      },
    ],
  })

export type InputCsvConversionJSON = z.infer<typeof InputCsvConversionJSONSchema>

export const InputCurrencyConversionSchema = z
  .object({
    input: z.number().meta({ description: 'Amount to convert' }),
    source: z
      .enum([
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
      ])
      .default('USD'),
    target: z.enum([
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
  })
  .meta({ examples: [{ input: 100.25, source: 'USD', target: 'CAD' }] })

export type InputCurrencyConversion = z.infer<typeof InputCurrencyConversionSchema>

export const InputCurrencyFormatSchema = z
  .object({
    input: z.number().meta({ description: 'Amount to format' }),
    target: z.enum([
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
  })
  .meta({ examples: [{ input: 10980.79, target: 'GBP' }] })

export type InputCurrencyFormat = z.infer<typeof InputCurrencyFormatSchema>

export const InputDataQuerySchema = z
  .object({
    input: z.string().meta({ description: 'XML or JSON string' }),
    query: z.string().meta({ description: 'XPath or JSONPath query' }),
  })
  .meta({
    examples: [
      {
        input:
          '{"properties": [{"name":"ID","value":"1234"},{"name":"Title","value":"Some Title"}]}',
        query: '$.properties[?(@.name == "ID")].value',
      },
    ],
  })

export type InputDataQuery = z.infer<typeof InputDataQuerySchema>

export const InputDateTimeConversionSchema = z
  .object({
    format: z
      .string()
      .meta({ description: "Display format (defaults to 'yyyy-MM-dd HH:mm:ss')" })
      .exactOptional(),
    input: z.string().meta({ description: 'Source date and time' }),
    source: z
      .enum([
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
      ])
      .default('GMT Standard Time - (GMT) Greenwich Mean Time : Dublin, Edinburgh, Lisbon, London'),
    target: z
      .enum([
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
      ])
      .default('GMT Standard Time - (GMT) Greenwich Mean Time : Dublin, Edinburgh, Lisbon, London'),
  })
  .meta({
    examples: [
      {
        format: 'yyyy-MM-dd HH:mm:ss',
        input: '03/10/2010 09:00:00',
        source: 'GMT Standard Time - (GMT) Greenwich Mean Time : Dublin, Edinburgh, Lisbon, London',
        target: 'Central Standard Time - (GMT-06:00) Central Time (US & Canada)',
      },
    ],
  })

export type InputDateTimeConversion = z.infer<typeof InputDateTimeConversionSchema>

export const InputDateTimeDifferenceSchema = z
  .object({
    dateTime1: z.string().meta({ description: 'First date/time value' }),
    dateTime2: z.string().meta({ description: 'Second date/time value' }),
  })
  .meta({ examples: [{ dateTime1: '1/1/2010 12:37:19', dateTime2: '3/15/2011 14:27:49' }] })

export type InputDateTimeDifference = z.infer<typeof InputDateTimeDifferenceSchema>

export const InputDateTimeFormatSchema = z
  .object({
    culture: z
      .enum([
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
      ])
      .default('en-US')
      .meta({ description: 'Language culture' }),
    format: z.string().meta({ description: 'Output format' }),
    input: z.string().meta({ description: 'Source date and time' }),
  })
  .meta({ examples: [{ culture: 'en-GB', format: 'ddd', input: '03/10/2010 00:00:00' }] })

export type InputDateTimeFormat = z.infer<typeof InputDateTimeFormatSchema>

export const InputDateTimeInfoSchema = z
  .object({
    culture: z
      .enum([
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
      ])
      .default('en-US')
      .meta({ description: 'Language culture' }),
    input: z.string().meta({ description: 'Source date and time' }),
  })
  .meta({ examples: [{ culture: 'en-GB', input: '03/10/2010 09:00:00' }] })

export type InputDateTimeInfo = z.infer<typeof InputDateTimeInfoSchema>

export const InputGenerateHashSchema = z
  .object({
    algorithm: z
      .enum(['MD5', 'SHA1', 'SHA256', 'SHA384', 'SHA512'])
      .meta({ description: 'Hash algorithm' }),
    input: z.string().meta({ description: 'Hash source string' }),
  })
  .meta({ examples: [{ algorithm: 'SHA256', source: 'text to hash' }] })

export type InputGenerateHash = z.infer<typeof InputGenerateHashSchema>

export const InputGenerateUniqueIDSchema = z
  .object({
    uppercase: z
      .union([z.literal(true), z.literal(false)])
      .meta({ description: 'All uppercase alpha characters' }),
  })
  .meta({ examples: [{ uppercase: true }] })

export type InputGenerateUniqueID = z.infer<typeof InputGenerateUniqueIDSchema>

export const InputJoinStringsSchema = z
  .object({
    input: z.array(z.string()).meta({ description: 'Collection of strings to be joined' }),
    lower: z
      .union([z.literal(true), z.literal(false)])
      .meta({ description: 'Convert strings in collection to lowercase' }),
    separator: z.string().meta({ description: 'Separator character' }),
    trim: z
      .union([z.literal(true), z.literal(false)])
      .meta({ description: 'Trim strings in collection' }),
  })
  .meta({ examples: [{ input: ['The', 'brown', 'cow'], lower: true, separator: ';', trim: true }] })

export type InputJoinStrings = z.infer<typeof InputJoinStringsSchema>

export const InputJsonConversionCSVSchema = z
  .object({
    header: z.boolean().default(true).meta({ description: 'Include header row' }),
    input: z.string().meta({ description: 'JSON array object' }),
    omit: z.string().meta({ description: 'Columns to omit (comma separated)' }).exactOptional(),
    order: z.string().meta({ description: 'Column order (comma separated)' }).exactOptional(),
  })
  .meta({
    examples: [
      {
        header: true,
        input: [{ property1: 'value' }, { property2: 'value' }, { property3: 'value' }],
        omit: 'property1',
        order: 'property3,property2',
      },
    ],
  })

export type InputJsonConversionCSV = z.infer<typeof InputJsonConversionCSVSchema>

export const InputJsonConversionHTMLSchema = z
  .object({
    alternate: z.string().meta({ description: 'Alternate header row markup' }).exactOptional(),
    attributes: z
      .string()
      .meta({ description: 'Optional table attributes (single quoted values)' })
      .exactOptional(),
    header: z.boolean().default(true).meta({ description: 'Include header row' }),
    input: z.string().meta({ description: 'JSON array object' }),
    omit: z.string().meta({ description: 'Columns to omit (comma separated)' }).exactOptional(),
    order: z.string().meta({ description: 'Column order (comma separated)' }).exactOptional(),
  })
  .meta({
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
  })

export type InputJsonConversionHTML = z.infer<typeof InputJsonConversionHTMLSchema>

export const InputJsonConversionXMLSchema = z
  .object({
    input: z.string().meta({ description: 'JSON array object' }),
    root: z.string().meta({ description: 'Name of root node' }),
  })
  .meta({
    examples: [
      {
        input: '{"property1":"value","property2":"value","property3":"value"}',
        root: 'Properties',
      },
    ],
  })

export type InputJsonConversionXML = z.infer<typeof InputJsonConversionXMLSchema>

export const InputMarketIndexSchema = z
  .object({
    date: z
      .string()
      .meta({ description: 'Date (yyyy-MM-dd, leave empty for last trading day)' })
      .exactOptional(),
    symbol: z
      .enum([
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
      ])
      .meta({ description: 'Market index' }),
  })
  .meta({ examples: [{ date: '2020-10-07T00:00:00.000Z', symbol: 'DJI.INDX' }] })

export type InputMarketIndex = z.infer<typeof InputMarketIndexSchema>

export const InputNumberRangeSchema = z
  .object({
    end: z.number().min(0).meta({ description: 'End of range' }),
    start: z.number().min(0).meta({ description: 'Start of range' }),
  })
  .meta({ examples: [{ end: 1000000, start: 1 }] })

export type InputNumberRange = z.infer<typeof InputNumberRangeSchema>

export const InputQRCodeSchema = z
  .object({
    input: z.string().meta({ description: 'Text value(s) (vertical bar delimited by type)' }),
    payload: z
      .enum([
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
      ])
      .default('Plain Text (string)')
      .meta({ description: 'Payload type' }),
  })
  .meta({
    examples: [{ input: 'someone@example.com|Test message|This is a test.', payload: 'Mail' }],
  })

export type InputQRCode = z.infer<typeof InputQRCodeSchema>

export const InputRedactStringSchema = z
  .object({
    regex: z
      .string()
      .meta({ description: 'Regular expression pattern for matching strings' })
      .exactOptional(),
    source: z.string().meta({ description: 'String containing the complete text' }),
    value: z.string().meta({ description: 'Individual string to redact' }).exactOptional(),
    values: z
      .array(z.string())
      .meta({ description: 'Collection of strings to redact' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        regex: '[A-Za-z]{5}',
        source: 'The brown cow',
        value: 'brown',
        values: ['The', 'brown', 'cow'],
      },
    ],
  })

export type InputRedactString = z.infer<typeof InputRedactStringSchema>

export const InputReplaceStringSchema = z
  .object({
    replacement: z.string().meta({ description: 'Replacement text' }),
    source: z.string().meta({ description: 'String containing the text to be replaced' }),
    value: z.string().meta({ description: 'Text to replace' }),
  })
  .meta({ examples: [{ replacement: 'dog', source: 'The brown cow', value: 'cow' }] })

export type InputReplaceString = z.infer<typeof InputReplaceStringSchema>

export const InputSplitStringSchema = z
  .object({
    characters: z
      .string()
      .meta({ description: 'One or more characters that will be used to split the text' }),
    input: z.string().meta({ description: 'Text to split' }),
  })
  .meta({ examples: [{ characters: ',', input: 'The,brown,cow' }] })

export type InputSplitString = z.infer<typeof InputSplitStringSchema>

export const InputStockPricesSchema = z
  .object({
    date: z
      .string()
      .meta({ description: 'Date (yyyy-MM-dd, leave empty for latest)' })
      .exactOptional(),
    exchange: z
      .enum([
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
      ])
      .meta({ description: 'Stock exchange' })
      .exactOptional(),
    symbols: z.string().meta({ description: 'Stock ticker symbols (comma-separated, max 20)' }),
  })
  .meta({
    examples: [
      {
        date: '2020-10-07T00:00:00.000Z',
        exchange: 'XNYS (New York Stock Exchange)',
        symbols: 'MMM,CVX',
      },
    ],
  })

export type InputStockPrices = z.infer<typeof InputStockPricesSchema>

export const InputStringSchema = z
  .object({ source: z.string().meta({ description: 'String variable or text value' }) })
  .meta({ examples: [{ source: 'The brown cow' }] })

export type InputString = z.infer<typeof InputStringSchema>

export const InputStringComparisonSchema = z
  .object({
    compare: z.string().meta({ description: 'Comparison string' }),
    input: z.string().meta({ description: 'Original string' }),
    lower: z
      .union([z.literal(true), z.literal(false)])
      .meta({ description: 'Convert strings to lowercase before comparison' }),
    trim: z
      .union([z.literal(true), z.literal(false)])
      .meta({ description: 'Trim strings before comparison' }),
  })
  .meta({ examples: [{ compare: 'dog', input: 'Cow', lower: true, trim: true }] })

export type InputStringComparison = z.infer<typeof InputStringComparisonSchema>

export const InputStringContainsSchema = z
  .object({
    find: z.string().meta({ description: 'Text to match' }),
    input: z.string().meta({ description: 'Text to search' }),
    lower: z
      .union([z.literal(true), z.literal(false)])
      .meta({ description: 'Convert strings to lowercase' }),
  })
  .meta({ examples: [{ find: 'cow', input: 'The brown cow', lower: true }] })

export type InputStringContains = z.infer<typeof InputStringContainsSchema>

export const InputStringToFileSchema = z
  .object({
    extension: z
      .enum(['TXT', 'CSV', 'HTML', 'XML', 'CSS', 'JSON', 'JS'])
      .default('TXT')
      .meta({ description: 'File extension' }),
    filename: z.string().meta({ description: 'Name of file (without extension)' }),
    input: z.string().meta({ description: 'Text string (body of file)' }),
  })
  .meta({ examples: [{ extension: 'TXT', filename: 'Test', input: 'This is a test.' }] })

export type InputStringToFile = z.infer<typeof InputStringToFileSchema>

export const InputTextToSpeechSchema = z
  .object({
    text: z.string().meta({ description: 'Text to convert (10,000 characters max)' }),
    type: z
      .enum(['PlainText', 'SSML'])
      .default('PlainText')
      .meta({ description: 'Text or file type' }),
    voice: z
      .enum([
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
      ])
      .default('en-US, Aria (Female)')
      .meta({ description: 'Voice locale (must match language of input text)' }),
  })
  .meta({
    examples: [{ text: 'This is sample text.', type: 'PlainText', voice: 'en-US, Aria (Female)' }],
  })

export type InputTextToSpeech = z.infer<typeof InputTextToSpeechSchema>

export const InputTranslateStringSchema = z
  .object({
    input: z.string().meta({ description: 'String containing the text to be translated' }),
    language: z
      .enum([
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
      ])
      .meta({ description: 'Translation language' }),
  })
  .meta({ examples: [{ input: 'The brown cow', language: 'German' }] })

export type InputTranslateString = z.infer<typeof InputTranslateStringSchema>

export const InputTrimStringSchema = z
  .object({
    source: z.string().meta({ description: 'String containing the text to be trimmed' }),
    type: z.enum(['Start', 'End', 'Both']).meta({ description: 'Type of white space to remove' }),
  })
  .meta({ examples: [{ source: '  The brown cow  ', type: 'Both' }] })

export type InputTrimString = z.infer<typeof InputTrimStringSchema>

export const InputVerifyHashSchema = z
  .object({
    algorithm: z
      .enum(['MD5', 'SHA1', 'SHA256', 'SHA384', 'SHA512'])
      .meta({ description: 'Hash algorithm' }),
    hash: z.string().meta({ description: 'Hashed result' }),
    input: z.string().meta({ description: 'Original source string' }),
  })
  .meta({
    examples: [
      {
        algorithm: 'SHA256',
        hash: 'a52b8248f023cebd33aeeddda695f60d2561c0c9',
        source: 'this is a really good test',
      },
    ],
  })

export type InputVerifyHash = z.infer<typeof InputVerifyHashSchema>

export const InputXmlConversionJSONSchema = z
  .object({ input: z.string().meta({ description: 'XML string' }) })
  .meta({ examples: [{ input: '<properties><property1>value</property1></properties>' }] })

export type InputXmlConversionJSON = z.infer<typeof InputXmlConversionJSONSchema>

export const OutputBooleanSchema = z
  .object({ result: z.boolean().meta({ description: 'Result' }).exactOptional() })
  .meta({ examples: [{ result: true }] })

export type OutputBoolean = z.infer<typeof OutputBooleanSchema>

export const OutputCollectionNumberSchema = z
  .object({
    item: z.number().meta({ description: 'First Value' }).exactOptional(),
    items: z.array(z.number()).meta({ description: 'All Values' }).exactOptional(),
    status: z.boolean().meta({ description: 'Success' }).exactOptional(),
  })
  .meta({ examples: [{ item: 1.25, items: [1.25, 2.5, 3.75], status: false }] })

export type OutputCollectionNumber = z.infer<typeof OutputCollectionNumberSchema>

export const OutputCollectionResultSchema = z
  .object({
    result: z.array(z.string()).meta({ description: 'Modified collection result' }).exactOptional(),
  })
  .meta({ examples: [{ result: ['a', 'b', 'c'] }] })

export type OutputCollectionResult = z.infer<typeof OutputCollectionResultSchema>

export const OutputCollectionStringSchema = z
  .object({
    item: z.string().meta({ description: 'First Value' }).exactOptional(),
    items: z.array(z.string()).meta({ description: 'All Values' }).exactOptional(),
    status: z.boolean().meta({ description: 'Success' }).exactOptional(),
  })
  .meta({ examples: [{ item: 'string', items: ['string'], status: false }] })

export type OutputCollectionString = z.infer<typeof OutputCollectionStringSchema>

export const OutputDateDifferenceSchema = z
  .object({
    days: z.number().meta({ description: 'Days' }).exactOptional(),
    hours: z.number().meta({ description: 'Hours' }).exactOptional(),
    milliseconds: z.number().meta({ description: 'Milliseconds' }).exactOptional(),
    minutes: z.number().meta({ description: 'Minutes' }).exactOptional(),
    months: z.number().meta({ description: 'Months' }).exactOptional(),
    ticks: z.number().meta({ description: 'Ticks' }).exactOptional(),
    totalDays: z.number().meta({ description: 'Total Days' }).exactOptional(),
    totalHours: z.number().meta({ description: 'Total Hours' }).exactOptional(),
    totalMilliseconds: z.number().meta({ description: 'Total Milliseconds' }).exactOptional(),
    totalMinutes: z.number().meta({ description: 'Total Minutes' }).exactOptional(),
    totalMonths: z.number().meta({ description: 'Total Months' }).exactOptional(),
    totalSeconds: z.number().meta({ description: 'Total Seconds' }).exactOptional(),
    totalYears: z.number().meta({ description: 'Total Years' }).exactOptional(),
    years: z.number().meta({ description: 'Years' }).exactOptional(),
  })
  .meta({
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
  })

export type OutputDateDifference = z.infer<typeof OutputDateDifferenceSchema>

export const OutputDateInfoSchema = z
  .object({
    DayOfWeek: z.number().meta({ description: 'DayOfWeek' }).exactOptional(),
    DayOfYear: z.number().meta({ description: 'DayOfYear' }).exactOptional(),
    MinutesInDay: z.number().meta({ description: 'MinutesInDay' }).exactOptional(),
    SecondsInDay: z.number().meta({ description: 'SecondsInDay' }).exactOptional(),
    Ticks: z.number().meta({ description: 'Ticks' }).exactOptional(),
    WeekOfYear: z.number().meta({ description: 'WeekOfYear' }).exactOptional(),
  })
  .meta({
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
  })

export type OutputDateInfo = z.infer<typeof OutputDateInfoSchema>

export const OutputFileByteSchema = z
  .object({
    result: z
      .string()
      .regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
      .meta({ description: 'Result' })
      .exactOptional(),
  })
  .meta({ examples: [{ result: 'Base64 encoded string (byte array)' }] })

export type OutputFileByte = z.infer<typeof OutputFileByteSchema>

export const OutputMarketIndexSchema = z
  .object({
    adj_close: z.number().meta({ description: 'Adjusted close value' }).exactOptional(),
    adj_high: z.number().meta({ description: 'Adjusted high value' }).exactOptional(),
    adj_low: z.number().meta({ description: 'Adjusted low value' }).exactOptional(),
    adj_open: z.number().meta({ description: 'Adjusted open value' }).exactOptional(),
    adj_volume: z.number().meta({ description: 'Adjusted trading volume' }).exactOptional(),
    close: z.number().meta({ description: 'Close value' }).exactOptional(),
    date: z.string().meta({ description: 'Date' }).exactOptional(),
    exchange: z.string().meta({ description: 'Market exchange' }).exactOptional(),
    high: z.number().meta({ description: 'High value' }).exactOptional(),
    low: z.number().meta({ description: 'Low value' }).exactOptional(),
    open: z.number().meta({ description: 'Open value' }).exactOptional(),
    symbol: z.string().meta({ description: 'Index symbol' }).exactOptional(),
    volume: z.number().meta({ description: 'Trading volume' }).exactOptional(),
  })
  .meta({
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
  })

export type OutputMarketIndex = z.infer<typeof OutputMarketIndexSchema>

export const OutputMultiCollectionSchema = z
  .object({
    result1: z.array(z.string()).meta({ description: 'First collection result' }).exactOptional(),
    result2: z.array(z.string()).meta({ description: 'Second collection result' }).exactOptional(),
  })
  .meta({ examples: [{ result1: ['a', 'b', 'c'], result2: ['d', 'e', 'f'] }] })

export type OutputMultiCollection = z.infer<typeof OutputMultiCollectionSchema>

export const OutputNumberSchema = z
  .object({ result: z.number().meta({ description: 'Result' }).exactOptional() })
  .meta({ examples: [{ result: 1 }] })

export type OutputNumber = z.infer<typeof OutputNumberSchema>

export const OutputStockPriceSchema = z
  .object({
    result: z
      .array(
        z.object({
          close: z.number().meta({ description: 'Close' }).exactOptional(),
          date: z.string().meta({ description: 'Date' }).exactOptional(),
          exchange: z.string().meta({ description: 'Stock exchange' }).exactOptional(),
          high: z.number().meta({ description: 'High' }).exactOptional(),
          low: z.number().meta({ description: 'Low' }).exactOptional(),
          open: z.number().meta({ description: 'Open' }).exactOptional(),
          symbol: z.string().meta({ description: 'Ticker symbol' }).exactOptional(),
          volume: z.number().meta({ description: 'Volume' }).exactOptional(),
        }),
      )
      .meta({ description: 'Stock price information' })
      .exactOptional(),
  })
  .meta({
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
  })

export type OutputStockPrice = z.infer<typeof OutputStockPriceSchema>

export const OutputStringSchema = z
  .object({ result: z.string().meta({ description: 'Result' }).exactOptional() })
  .meta({ examples: [{ result: 'string' }] })

export type OutputString = z.infer<typeof OutputStringSchema>

export const OutputStringArraySchema = z
  .object({ data: z.array(z.string()).meta({ description: 'data' }).exactOptional() })
  .meta({ examples: [{ data: ['string'] }] })

export type OutputStringArray = z.infer<typeof OutputStringArraySchema>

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
  form: z.object({
    file: z.file().meta({ description: 'Source image file' }),
    format: z
      .enum(['PNG', 'JPG', 'GIF', 'BMP', 'TIF'])
      .default('PNG')
      .meta({ description: 'Output file format' }),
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
  form: z.object({
    Height: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Height (Y-axis down, negative to reverse)' }),
    Width: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Width (X-axis right, negative to reverse)' }),
    file: z.file().meta({ description: 'Source image file' }),
    position: z
      .enum([
        'TopLeft',
        'TopCenter',
        'TopRight',
        'MiddleLeft',
        'MiddleCenter',
        'MiddleRight',
        'BottomLeft',
        'BottomCenter',
        'BottomRight',
      ])
      .default('TopLeft')
      .meta({ description: 'Crop start position (use negative values to reverse crop area)' }),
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
  json: z
    .object({ source: z.string().meta({ description: 'Encoded string variable or text value' }) })
    .meta({ examples: [{ source: 'VGhlIGJyb3duIGNvdw==' }] }),
  response: OutputStringSchema,
})

export const postEncodeStringHandler = defineHandler({
  json: InputStringSchema,
  response: OutputStringSchema,
})

export const postFileToStringHandler = defineHandler({
  form: z.object({ file: z.file().meta({ description: 'Source file (10MB limit)' }) }),
  response: OutputStringSchema,
})

export const postFilterCollectionHandler = defineHandler({
  json: InputCollectionFilterSchema,
  response: OutputCollectionResultSchema,
})

export const postFlipImageHandler = defineHandler({
  form: z.object({
    file: z.file().meta({ description: 'Source image file' }),
    orientation: z
      .enum(['Horizontal', 'Vertical'])
      .default('Horizontal')
      .meta({ description: 'Horizontal or Vertical' }),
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
  form: z.object({
    algorithm: z
      .enum([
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
      ])
      .default('Bicubic (default)')
      .meta({ description: 'Optimize output quality of the target image' }),
    file: z.file().meta({ description: 'Source image file' }),
    height: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Image height (pixels or percent)' })
      .exactOptional(),
    units: z
      .enum(['Pixels', 'Percent'])
      .default('Pixels')
      .meta({ description: 'Image adjustment units' }),
    width: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Image width (pixels or percent)' })
      .exactOptional(),
  }),
})

export const postRotateImageHandler = defineHandler({
  form: z.object({
    degrees: z.string().meta({ description: 'Number of degrees' }),
    file: z.file().meta({ description: 'Source image file' }),
  }),
})

export const postRoundNumberHandler = defineHandler({
  json: InputCalculateNumberSchema,
  response: OutputNumberSchema,
})

export const postShortenLinkHandler = defineHandler({
  json: z
    .object({ source: z.string().meta({ description: 'String variable or text value' }) })
    .meta({
      examples: [{ source: 'http://www.somewebsite.com/path1/path2?query1=value&query2=value' }],
    }),
  response: OutputStringSchema,
})

export const postSortCollectionHandler = defineHandler({
  json: InputCollectionSortSchema,
  response: OutputCollectionResultSchema,
})

export const postSpeechToTextHandler = defineHandler({
  form: z.object({
    file: z.file().meta({ description: 'Source audio file (WAV, MP3, AAC, M4A)' }),
    language: z
      .enum([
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
      ])
      .default('English (United States)')
      .meta({ description: 'Language of audio input' }),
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
  response: z.file(),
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
  json: z
    .object({ source: z.string().meta({ description: 'Encoded string variable or text value' }) })
    .meta({ examples: [{ source: 'The%20brown%20cow' }] }),
  response: OutputStringSchema,
})

export const postURLEncodeHandler = defineHandler({
  json: InputStringSchema,
  response: OutputStringSchema,
})

export const postValidateEmailHandler = defineHandler({
  json: z
    .object({ source: z.string().meta({ description: 'String variable or text value' }) })
    .meta({ examples: [{ source: 'some user @ bademail-com' }] }),
  response: OutputStringSchema,
})

export const postVerifyHashHandler = defineHandler({
  json: InputVerifyHashSchema,
  response: OutputBooleanSchema,
})

export const postWatermarkImageHandler = defineHandler({
  form: z.object({
    color: z.string().default('000000').meta({ description: 'Text color hex value' }),
    file: z.file().meta({ description: 'Source image file' }),
    font: z
      .enum([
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
      ])
      .default('Arial')
      .meta({ description: 'Text font' }),
    horizontal: z
      .enum(['Left', 'Center', 'Right'])
      .default('Center')
      .meta({ description: 'Horizontal alignment' }),
    size: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Font size (points)' }),
    text: z.string().meta({ description: 'Watermark text' }),
    vertical: z
      .enum(['Top', 'Center', 'Bottom'])
      .default('Center')
      .meta({ description: 'Vertical alignment' }),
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
