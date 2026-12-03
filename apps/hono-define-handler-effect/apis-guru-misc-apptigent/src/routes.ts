import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const InputCalculateMinMaxSchema = Schema.Struct({
  input: Schema.Array(Schema.Number).annotate({
    description: 'Colllection of values to calculate',
  }),
  type: Schema.Literals(['Minimum', 'Maximum'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('Minimum')))
    .annotate({ description: 'Minimum or Maximum' }),
}).annotate({ jsonSchemaExamples: [{ input: [1, 2, 3, 4, 5], type: 'Minimum' }] })

export type InputCalculateMinMax = Schema.Schema.Type<typeof InputCalculateMinMaxSchema>

export const InputCalculateNumberSchema = Schema.Struct({
  decimals: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Round to number of decimal places',
  }),
  input: Schema.Number.annotate({ description: 'Numeric value to calculate' }),
}).annotate({ jsonSchemaExamples: [{ decimals: 2, input: 0.195928 }] })

export type InputCalculateNumber = Schema.Schema.Type<typeof InputCalculateNumberSchema>

export const InputCalculateNumbersSchema = Schema.Struct({
  decimals: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Round to number of decimal places',
  }),
  input: Schema.Number.annotate({ description: 'Numeric value' }),
  value: Schema.Number.annotate({ description: 'Addend, subtrahend, factor, divisor or radicand' }),
}).annotate({ jsonSchemaExamples: [{ decimals: 2, input: 4, value: 2 }] })

export type InputCalculateNumbers = Schema.Schema.Type<typeof InputCalculateNumbersSchema>

export const InputCalculatePowerSchema = Schema.Struct({
  decimals: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Round to number of decimal places',
  }),
  input: Schema.Number.annotate({ description: 'Number to raise' }),
  power: Schema.Number.annotate({ description: 'Power' }),
}).annotate({ jsonSchemaExamples: [{ decimals: 2, input: 5.53, power: 4 }] })

export type InputCalculatePower = Schema.Schema.Type<typeof InputCalculatePowerSchema>

export const InputCalculateSeriesSchema = Schema.Struct({
  decimals: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Round to number of decimal places',
  }),
  input: Schema.Array(Schema.Number).annotate({
    description: 'Colllection of values to calculate',
  }),
}).annotate({ jsonSchemaExamples: [{ decimals: 2, input: [1, 2, 3, 4, 5] }] })

export type InputCalculateSeries = Schema.Schema.Type<typeof InputCalculateSeriesSchema>

export const InputCaseConversionSchema = Schema.Struct({
  alphacase: Schema.Literals(['Upper', 'Lower', 'Title']).annotate({
    description: 'Case of conversion result',
  }),
  input: Schema.String.annotate({ description: 'String containing the text to convert' }),
}).annotate({ jsonSchemaExamples: [{ alphacase: 'Upper', input: 'the brown cow' }] })

export type InputCaseConversion = Schema.Schema.Type<typeof InputCaseConversionSchema>

export const InputCollectionConversionSchema = Schema.Struct({
  input: Schema.Array(Schema.String).annotate({
    description: 'Collection containing strings to convert',
  }),
  name: Schema.String.annotate({ description: 'Collection name' }),
}).annotate({ jsonSchemaExamples: [{ input: ['a', 'b', 'c', 'd', 'e'], name: 'Items' }] })

export type InputCollectionConversion = Schema.Schema.Type<typeof InputCollectionConversionSchema>

export const InputCollectionConversionXMLSchema = Schema.Struct({
  child: Schema.String.annotate({ description: 'Name of child XML node(s)' }),
  input: Schema.Array(Schema.String).annotate({
    description: 'Collection containing strings to convert',
  }),
  root: Schema.String.annotate({ description: 'Name of root XML node' }),
}).annotate({
  jsonSchemaExamples: [{ child: 'Item', input: ['a', 'b', 'c', 'd', 'e'], root: 'Items' }],
})

export type InputCollectionConversionXML = Schema.Schema.Type<
  typeof InputCollectionConversionXMLSchema
>

export const InputCollectionCountSchema = Schema.Struct({
  input: Schema.Array(Schema.String).annotate({ description: 'Collection of items to count' }),
}).annotate({ jsonSchemaExamples: [{ input: ['a', 'd', 'c', 'b', 'e'] }] })

export type InputCollectionCount = Schema.Schema.Type<typeof InputCollectionCountSchema>

export const InputCollectionFilterSchema = Schema.Struct({
  input: Schema.Array(Schema.String).annotate({ description: 'Collection of strings to filter' }),
  keywords: Schema.String.annotate({
    description: 'Keywords (separate multiple values with commas)',
  }),
  match: Schema.Literals(['Any', 'All', 'None'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('Any')))
    .annotate({ description: 'Match type' }),
}).annotate({
  jsonSchemaExamples: [
    { input: ['the cow', 'jumped over', 'the moon'], keywords: 'cow,moon', match: 'Any' },
  ],
})

export type InputCollectionFilter = Schema.Schema.Type<typeof InputCollectionFilterSchema>

export const InputCollectionModifySchema = Schema.Struct({
  index: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Index position for operation (leave blank to specify end of collection)',
    }),
  ),
  input: Schema.Array(Schema.String).annotate({
    description: 'Collection of values or objects to modify',
  }),
  item: Schema.optionalKey(
    Schema.String.annotate({ description: 'Item (for multiple items, leave blank and use Items)' }),
  ),
  items: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Items (Collection, for a single item leave blank and use Item)',
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ index: '0', input: ['a', 'b', 'c'], item: 'd', items: '' }] })

export type InputCollectionModify = Schema.Schema.Type<typeof InputCollectionModifySchema>

export const InputCollectionReplaceSchema = Schema.Struct({
  ignoreCase: Schema.Literals([true, false])
    .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
    .annotate({ description: 'Ignore case' }),
  input: Schema.Array(Schema.String).annotate({ description: 'Collection of strings' }),
  match: Schema.String.annotate({ description: 'Match value' }),
  replacement: Schema.String.annotate({ description: 'Replacement value' }),
}).annotate({
  jsonSchemaExamples: [
    {
      ignoreCase: true,
      input: ['the brown cow', 'jumped over', 'the brown dog'],
      match: 'Brown',
      replacement: 'spotted',
    },
  ],
})

export type InputCollectionReplace = Schema.Schema.Type<typeof InputCollectionReplaceSchema>

export const InputCollectionSearchSchema = Schema.Struct({
  ignorecase: Schema.optionalKey(
    Schema.Literals([true, false]).annotate({
      description: 'Ignore case when performing comparison',
    }),
  ),
  input: Schema.Array(Schema.String).annotate({ description: 'Collection of strings to search' }),
  match: Schema.String.annotate({ description: 'Text to match' }),
  trim: Schema.optionalKey(
    Schema.Literals([true, false]).annotate({
      description: 'Trim white space from comparison string',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    { ignorecase: true, input: ['the', 'brown', 'cow '], match: 'cow', trim: true },
  ],
})

export type InputCollectionSearch = Schema.Schema.Type<typeof InputCollectionSearchSchema>

export const InputCollectionSearchNumericSchema = Schema.Struct({
  input: Schema.Array(Schema.Number).annotate({ description: 'Collection of strings to search' }),
  match: Schema.Number.annotate({ description: 'Number to match' }),
  type: Schema.Literals(['Integer', 'Decimal'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('Integer')))
    .annotate({ description: 'Type of number - integer or decimal' }),
}).annotate({
  jsonSchemaExamples: [
    { input: [1.25, 10.5, 20.75, 51.25, 119.6, 301.25], match: '1.25,', type: 'Decimal' },
  ],
})

export type InputCollectionSearchNumeric = Schema.Schema.Type<
  typeof InputCollectionSearchNumericSchema
>

export const InputCollectionSortSchema = Schema.Struct({
  input: Schema.Array(Schema.String).annotate({ description: 'Collection of strings to sort' }),
  order: Schema.Literals(['Ascending', 'Descending'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('Ascending')))
    .annotate({ description: 'Sort order' }),
}).annotate({ jsonSchemaExamples: [{ input: ['a', 'd', 'c', 'b', 'e'], order: 'Ascending' }] })

export type InputCollectionSort = Schema.Schema.Type<typeof InputCollectionSortSchema>

export const InputCollectionSplitSchema = Schema.Struct({
  index: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Index location to split (leave empty to use Match value)',
    }),
  ),
  input: Schema.Array(Schema.String).annotate({ description: 'Collection of items to split' }),
  match: Schema.optionalKey(
    Schema.String.annotate({
      description: 'String to match (explicit, case-insensitive, leave empty to use Index)',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    { index: '', input: ['the cow', 'jumped over', 'the moon'], match: 'jumped over' },
  ],
})

export type InputCollectionSplit = Schema.Schema.Type<typeof InputCollectionSplitSchema>

export const InputConvertAngleSchema = Schema.Struct({
  input: Schema.Number,
  source: Schema.Literals([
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
  target: Schema.Literals([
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
}).annotate({
  jsonSchemaExamples: [{ input: 16.036844, source: 'Arcminute', target: 'Arcsecond' }],
})

export type InputConvertAngle = Schema.Schema.Type<typeof InputConvertAngleSchema>

export const InputConvertAreaSchema = Schema.Struct({
  input: Schema.Number,
  source: Schema.Literals([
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
  target: Schema.Literals([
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
}).annotate({ jsonSchemaExamples: [{ input: 0.416714, source: 'Acre', target: 'SquareFoot' }] })

export type InputConvertArea = Schema.Schema.Type<typeof InputConvertAreaSchema>

export const InputConvertDistanceSchema = Schema.Struct({
  input: Schema.Number,
  source: Schema.Literals([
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
  target: Schema.Literals([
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
}).annotate({ jsonSchemaExamples: [{ input: 0.525505, source: 'Meter', target: 'Foot' }] })

export type InputConvertDistance = Schema.Schema.Type<typeof InputConvertDistanceSchema>

export const InputConvertDurationSchema = Schema.Struct({
  input: Schema.Number,
  source: Schema.Literals([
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
  target: Schema.Literals([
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
}).annotate({ jsonSchemaExamples: [{ input: 0.66375, source: 'Day', target: 'Hour' }] })

export type InputConvertDuration = Schema.Schema.Type<typeof InputConvertDurationSchema>

export const InputConvertEnergySchema = Schema.Struct({
  input: Schema.Number,
  source: Schema.Literals([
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
  target: Schema.Literals([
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
}).annotate({ jsonSchemaExamples: [{ input: 0.397155, source: 'Calorie', target: 'Joule' }] })

export type InputConvertEnergy = Schema.Schema.Type<typeof InputConvertEnergySchema>

export const InputConvertPowerSchema = Schema.Struct({
  input: Schema.Number,
  source: Schema.Literals([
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
  target: Schema.Literals([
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
}).annotate({ jsonSchemaExamples: [{ input: 0.866107, source: 'Gigawatt', target: 'Kilowatt' }] })

export type InputConvertPower = Schema.Schema.Type<typeof InputConvertPowerSchema>

export const InputConvertSpeedSchema = Schema.Struct({
  input: Schema.Number,
  source: Schema.Literals([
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
  target: Schema.Literals([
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
}).annotate({ jsonSchemaExamples: [{ input: 0.278054, source: 'Knot', target: 'MilePerHour' }] })

export type InputConvertSpeed = Schema.Schema.Type<typeof InputConvertSpeedSchema>

export const InputConvertTemperatureSchema = Schema.Struct({
  input: Schema.Number,
  source: Schema.Literals(['Celsius', 'Fahrenheit', 'Newton', 'Kelvin']),
  target: Schema.Literals(['Celsius', 'Fahrenheit', 'Newton', 'Kelvin']),
}).annotate({ jsonSchemaExamples: [{ input: 10, source: 'Celsius', target: 'Fahrenheit' }] })

export type InputConvertTemperature = Schema.Schema.Type<typeof InputConvertTemperatureSchema>

export const InputConvertVolumeSchema = Schema.Struct({
  input: Schema.Number,
  source: Schema.Literals([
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
  target: Schema.Literals([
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
}).annotate({ jsonSchemaExamples: [{ input: 1.5, source: 'CubicFoot', target: 'CubicMeter' }] })

export type InputConvertVolume = Schema.Schema.Type<typeof InputConvertVolumeSchema>

export const InputConvertWeightSchema = Schema.Struct({
  input: Schema.Number,
  source: Schema.Literals([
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
  target: Schema.Literals([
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
}).annotate({ jsonSchemaExamples: [{ input: 5.7, source: 'Gram', target: 'Ounce' }] })

export type InputConvertWeight = Schema.Schema.Type<typeof InputConvertWeightSchema>

export const InputCsvConversionJSONSchema = Schema.Struct({
  header: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Include header row',
  }),
  input: Schema.String.annotate({ description: 'CSV string' }),
}).annotate({
  jsonSchemaExamples: [
    {
      header: true,
      input: 'Property1,Property2,Property3\r\nvalue,value,value\r\nvalue,value,value',
    },
  ],
})

export type InputCsvConversionJSON = Schema.Schema.Type<typeof InputCsvConversionJSONSchema>

export const InputCurrencyConversionSchema = Schema.Struct({
  input: Schema.Number.annotate({ description: 'Amount to convert' }),
  source: Schema.Literals([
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
  ]).pipe(Schema.withDecodingDefault(Effect.succeed('USD'))),
  target: Schema.Literals([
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
}).annotate({ jsonSchemaExamples: [{ input: 100.25, source: 'USD', target: 'CAD' }] })

export type InputCurrencyConversion = Schema.Schema.Type<typeof InputCurrencyConversionSchema>

export const InputCurrencyFormatSchema = Schema.Struct({
  input: Schema.Number.annotate({ description: 'Amount to format' }),
  target: Schema.Literals([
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
}).annotate({ jsonSchemaExamples: [{ input: 10980.79, target: 'GBP' }] })

export type InputCurrencyFormat = Schema.Schema.Type<typeof InputCurrencyFormatSchema>

export const InputDataQuerySchema = Schema.Struct({
  input: Schema.String.annotate({ description: 'XML or JSON string' }),
  query: Schema.String.annotate({ description: 'XPath or JSONPath query' }),
}).annotate({
  jsonSchemaExamples: [
    {
      input: '{"properties": [{"name":"ID","value":"1234"},{"name":"Title","value":"Some Title"}]}',
      query: '$.properties[?(@.name == "ID")].value',
    },
  ],
})

export type InputDataQuery = Schema.Schema.Type<typeof InputDataQuerySchema>

export const InputDateTimeConversionSchema = Schema.Struct({
  format: Schema.optionalKey(
    Schema.String.annotate({ description: "Display format (defaults to 'yyyy-MM-dd HH:mm:ss')" }),
  ),
  input: Schema.String.annotate({ description: 'Source date and time' }),
  source: Schema.Literals([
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
  ]).pipe(
    Schema.withDecodingDefault(
      Effect.succeed(
        'GMT Standard Time - (GMT) Greenwich Mean Time : Dublin, Edinburgh, Lisbon, London',
      ),
    ),
  ),
  target: Schema.Literals([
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
  ]).pipe(
    Schema.withDecodingDefault(
      Effect.succeed(
        'GMT Standard Time - (GMT) Greenwich Mean Time : Dublin, Edinburgh, Lisbon, London',
      ),
    ),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      format: 'yyyy-MM-dd HH:mm:ss',
      input: '03/10/2010 09:00:00',
      source: 'GMT Standard Time - (GMT) Greenwich Mean Time : Dublin, Edinburgh, Lisbon, London',
      target: 'Central Standard Time - (GMT-06:00) Central Time (US & Canada)',
    },
  ],
})

export type InputDateTimeConversion = Schema.Schema.Type<typeof InputDateTimeConversionSchema>

export const InputDateTimeDifferenceSchema = Schema.Struct({
  dateTime1: Schema.String.annotate({ description: 'First date/time value' }),
  dateTime2: Schema.String.annotate({ description: 'Second date/time value' }),
}).annotate({
  jsonSchemaExamples: [{ dateTime1: '1/1/2010 12:37:19', dateTime2: '3/15/2011 14:27:49' }],
})

export type InputDateTimeDifference = Schema.Schema.Type<typeof InputDateTimeDifferenceSchema>

export const InputDateTimeFormatSchema = Schema.Struct({
  culture: Schema.Literals([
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
    .pipe(Schema.withDecodingDefault(Effect.succeed('en-US')))
    .annotate({ description: 'Language culture' }),
  format: Schema.String.annotate({ description: 'Output format' }),
  input: Schema.String.annotate({ description: 'Source date and time' }),
}).annotate({
  jsonSchemaExamples: [{ culture: 'en-GB', format: 'ddd', input: '03/10/2010 00:00:00' }],
})

export type InputDateTimeFormat = Schema.Schema.Type<typeof InputDateTimeFormatSchema>

export const InputDateTimeInfoSchema = Schema.Struct({
  culture: Schema.Literals([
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
    .pipe(Schema.withDecodingDefault(Effect.succeed('en-US')))
    .annotate({ description: 'Language culture' }),
  input: Schema.String.annotate({ description: 'Source date and time' }),
}).annotate({ jsonSchemaExamples: [{ culture: 'en-GB', input: '03/10/2010 09:00:00' }] })

export type InputDateTimeInfo = Schema.Schema.Type<typeof InputDateTimeInfoSchema>

export const InputGenerateHashSchema = Schema.Struct({
  algorithm: Schema.Literals(['MD5', 'SHA1', 'SHA256', 'SHA384', 'SHA512']).annotate({
    description: 'Hash algorithm',
  }),
  input: Schema.String.annotate({ description: 'Hash source string' }),
}).annotate({ jsonSchemaExamples: [{ algorithm: 'SHA256', source: 'text to hash' }] })

export type InputGenerateHash = Schema.Schema.Type<typeof InputGenerateHashSchema>

export const InputGenerateUniqueIDSchema = Schema.Struct({
  uppercase: Schema.Literals([true, false]).annotate({
    description: 'All uppercase alpha characters',
  }),
}).annotate({ jsonSchemaExamples: [{ uppercase: true }] })

export type InputGenerateUniqueID = Schema.Schema.Type<typeof InputGenerateUniqueIDSchema>

export const InputJoinStringsSchema = Schema.Struct({
  input: Schema.Array(Schema.String).annotate({
    description: 'Collection of strings to be joined',
  }),
  lower: Schema.Literals([true, false]).annotate({
    description: 'Convert strings in collection to lowercase',
  }),
  separator: Schema.String.annotate({ description: 'Separator character' }),
  trim: Schema.Literals([true, false]).annotate({ description: 'Trim strings in collection' }),
}).annotate({
  jsonSchemaExamples: [{ input: ['The', 'brown', 'cow'], lower: true, separator: ';', trim: true }],
})

export type InputJoinStrings = Schema.Schema.Type<typeof InputJoinStringsSchema>

export const InputJsonConversionCSVSchema = Schema.Struct({
  header: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Include header row',
  }),
  input: Schema.String.annotate({ description: 'JSON array object' }),
  omit: Schema.optionalKey(
    Schema.String.annotate({ description: 'Columns to omit (comma separated)' }),
  ),
  order: Schema.optionalKey(
    Schema.String.annotate({ description: 'Column order (comma separated)' }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      header: true,
      input: [{ property1: 'value' }, { property2: 'value' }, { property3: 'value' }],
      omit: 'property1',
      order: 'property3,property2',
    },
  ],
})

export type InputJsonConversionCSV = Schema.Schema.Type<typeof InputJsonConversionCSVSchema>

export const InputJsonConversionHTMLSchema = Schema.Struct({
  alternate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Alternate header row markup' }),
  ),
  attributes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional table attributes (single quoted values)' }),
  ),
  header: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Include header row',
  }),
  input: Schema.String.annotate({ description: 'JSON array object' }),
  omit: Schema.optionalKey(
    Schema.String.annotate({ description: 'Columns to omit (comma separated)' }),
  ),
  order: Schema.optionalKey(
    Schema.String.annotate({ description: 'Column order (comma separated)' }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type InputJsonConversionHTML = Schema.Schema.Type<typeof InputJsonConversionHTMLSchema>

export const InputJsonConversionXMLSchema = Schema.Struct({
  input: Schema.String.annotate({ description: 'JSON array object' }),
  root: Schema.String.annotate({ description: 'Name of root node' }),
}).annotate({
  jsonSchemaExamples: [
    { input: '{"property1":"value","property2":"value","property3":"value"}', root: 'Properties' },
  ],
})

export type InputJsonConversionXML = Schema.Schema.Type<typeof InputJsonConversionXMLSchema>

export const InputMarketIndexSchema = Schema.Struct({
  date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date (yyyy-MM-dd, leave empty for last trading day)' }),
  ),
  symbol: Schema.Literals([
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
  ]).annotate({ description: 'Market index' }),
}).annotate({ jsonSchemaExamples: [{ date: '2020-10-07T00:00:00.000Z', symbol: 'DJI.INDX' }] })

export type InputMarketIndex = Schema.Schema.Type<typeof InputMarketIndexSchema>

export const InputNumberRangeSchema = Schema.Struct({
  end: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'End of range',
  }),
  start: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Start of range',
  }),
}).annotate({ jsonSchemaExamples: [{ end: 1000000, start: 1 }] })

export type InputNumberRange = Schema.Schema.Type<typeof InputNumberRangeSchema>

export const InputQRCodeSchema = Schema.Struct({
  input: Schema.String.annotate({ description: 'Text value(s) (vertical bar delimited by type)' }),
  payload: Schema.Literals([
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
    .pipe(Schema.withDecodingDefault(Effect.succeed('Plain Text (string)')))
    .annotate({ description: 'Payload type' }),
}).annotate({
  jsonSchemaExamples: [
    { input: 'someone@example.com|Test message|This is a test.', payload: 'Mail' },
  ],
})

export type InputQRCode = Schema.Schema.Type<typeof InputQRCodeSchema>

export const InputRedactStringSchema = Schema.Struct({
  regex: Schema.optionalKey(
    Schema.String.annotate({ description: 'Regular expression pattern for matching strings' }),
  ),
  source: Schema.String.annotate({ description: 'String containing the complete text' }),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Individual string to redact' })),
  values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Collection of strings to redact' }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      regex: '[A-Za-z]{5}',
      source: 'The brown cow',
      value: 'brown',
      values: ['The', 'brown', 'cow'],
    },
  ],
})

export type InputRedactString = Schema.Schema.Type<typeof InputRedactStringSchema>

export const InputReplaceStringSchema = Schema.Struct({
  replacement: Schema.String.annotate({ description: 'Replacement text' }),
  source: Schema.String.annotate({ description: 'String containing the text to be replaced' }),
  value: Schema.String.annotate({ description: 'Text to replace' }),
}).annotate({ jsonSchemaExamples: [{ replacement: 'dog', source: 'The brown cow', value: 'cow' }] })

export type InputReplaceString = Schema.Schema.Type<typeof InputReplaceStringSchema>

export const InputSplitStringSchema = Schema.Struct({
  characters: Schema.String.annotate({
    description: 'One or more characters that will be used to split the text',
  }),
  input: Schema.String.annotate({ description: 'Text to split' }),
}).annotate({ jsonSchemaExamples: [{ characters: ',', input: 'The,brown,cow' }] })

export type InputSplitString = Schema.Schema.Type<typeof InputSplitStringSchema>

export const InputStockPricesSchema = Schema.Struct({
  date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date (yyyy-MM-dd, leave empty for latest)' }),
  ),
  exchange: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Stock exchange' }),
  ),
  symbols: Schema.String.annotate({
    description: 'Stock ticker symbols (comma-separated, max 20)',
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      date: '2020-10-07T00:00:00.000Z',
      exchange: 'XNYS (New York Stock Exchange)',
      symbols: 'MMM,CVX',
    },
  ],
})

export type InputStockPrices = Schema.Schema.Type<typeof InputStockPricesSchema>

export const InputStringSchema = Schema.Struct({
  source: Schema.String.annotate({ description: 'String variable or text value' }),
}).annotate({ jsonSchemaExamples: [{ source: 'The brown cow' }] })

export type InputString = Schema.Schema.Type<typeof InputStringSchema>

export const InputStringComparisonSchema = Schema.Struct({
  compare: Schema.String.annotate({ description: 'Comparison string' }),
  input: Schema.String.annotate({ description: 'Original string' }),
  lower: Schema.Literals([true, false]).annotate({
    description: 'Convert strings to lowercase before comparison',
  }),
  trim: Schema.Literals([true, false]).annotate({ description: 'Trim strings before comparison' }),
}).annotate({ jsonSchemaExamples: [{ compare: 'dog', input: 'Cow', lower: true, trim: true }] })

export type InputStringComparison = Schema.Schema.Type<typeof InputStringComparisonSchema>

export const InputStringContainsSchema = Schema.Struct({
  find: Schema.String.annotate({ description: 'Text to match' }),
  input: Schema.String.annotate({ description: 'Text to search' }),
  lower: Schema.Literals([true, false]).annotate({ description: 'Convert strings to lowercase' }),
}).annotate({ jsonSchemaExamples: [{ find: 'cow', input: 'The brown cow', lower: true }] })

export type InputStringContains = Schema.Schema.Type<typeof InputStringContainsSchema>

export const InputStringToFileSchema = Schema.Struct({
  extension: Schema.Literals(['TXT', 'CSV', 'HTML', 'XML', 'CSS', 'JSON', 'JS'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('TXT')))
    .annotate({ description: 'File extension' }),
  filename: Schema.String.annotate({ description: 'Name of file (without extension)' }),
  input: Schema.String.annotate({ description: 'Text string (body of file)' }),
}).annotate({
  jsonSchemaExamples: [{ extension: 'TXT', filename: 'Test', input: 'This is a test.' }],
})

export type InputStringToFile = Schema.Schema.Type<typeof InputStringToFileSchema>

export const InputTextToSpeechSchema = Schema.Struct({
  text: Schema.String.annotate({ description: 'Text to convert (10,000 characters max)' }),
  type: Schema.Literals(['PlainText', 'SSML'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('PlainText')))
    .annotate({ description: 'Text or file type' }),
  voice: Schema.Literals([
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
    .pipe(Schema.withDecodingDefault(Effect.succeed('en-US, Aria (Female)')))
    .annotate({ description: 'Voice locale (must match language of input text)' }),
}).annotate({
  jsonSchemaExamples: [
    { text: 'This is sample text.', type: 'PlainText', voice: 'en-US, Aria (Female)' },
  ],
})

export type InputTextToSpeech = Schema.Schema.Type<typeof InputTextToSpeechSchema>

export const InputTranslateStringSchema = Schema.Struct({
  input: Schema.String.annotate({ description: 'String containing the text to be translated' }),
  language: Schema.Literals([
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
  ]).annotate({ description: 'Translation language' }),
}).annotate({ jsonSchemaExamples: [{ input: 'The brown cow', language: 'German' }] })

export type InputTranslateString = Schema.Schema.Type<typeof InputTranslateStringSchema>

export const InputTrimStringSchema = Schema.Struct({
  source: Schema.String.annotate({ description: 'String containing the text to be trimmed' }),
  type: Schema.Literals(['Start', 'End', 'Both']).annotate({
    description: 'Type of white space to remove',
  }),
}).annotate({ jsonSchemaExamples: [{ source: '  The brown cow  ', type: 'Both' }] })

export type InputTrimString = Schema.Schema.Type<typeof InputTrimStringSchema>

export const InputVerifyHashSchema = Schema.Struct({
  algorithm: Schema.Literals(['MD5', 'SHA1', 'SHA256', 'SHA384', 'SHA512']).annotate({
    description: 'Hash algorithm',
  }),
  hash: Schema.String.annotate({ description: 'Hashed result' }),
  input: Schema.String.annotate({ description: 'Original source string' }),
}).annotate({
  jsonSchemaExamples: [
    {
      algorithm: 'SHA256',
      hash: 'a52b8248f023cebd33aeeddda695f60d2561c0c9',
      source: 'this is a really good test',
    },
  ],
})

export type InputVerifyHash = Schema.Schema.Type<typeof InputVerifyHashSchema>

export const InputXmlConversionJSONSchema = Schema.Struct({
  input: Schema.String.annotate({ description: 'XML string' }),
}).annotate({
  jsonSchemaExamples: [{ input: '<properties><property1>value</property1></properties>' }],
})

export type InputXmlConversionJSON = Schema.Schema.Type<typeof InputXmlConversionJSONSchema>

export const OutputBooleanSchema = Schema.Struct({
  result: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Result' })),
}).annotate({ jsonSchemaExamples: [{ result: true }] })

export type OutputBoolean = Schema.Schema.Type<typeof OutputBooleanSchema>

export const OutputCollectionNumberSchema = Schema.Struct({
  item: Schema.optionalKey(Schema.Number.annotate({ description: 'First Value' })),
  items: Schema.optionalKey(Schema.Array(Schema.Number).annotate({ description: 'All Values' })),
  status: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Success' })),
}).annotate({ jsonSchemaExamples: [{ item: 1.25, items: [1.25, 2.5, 3.75], status: false }] })

export type OutputCollectionNumber = Schema.Schema.Type<typeof OutputCollectionNumberSchema>

export const OutputCollectionResultSchema = Schema.Struct({
  result: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Modified collection result' }),
  ),
}).annotate({ jsonSchemaExamples: [{ result: ['a', 'b', 'c'] }] })

export type OutputCollectionResult = Schema.Schema.Type<typeof OutputCollectionResultSchema>

export const OutputCollectionStringSchema = Schema.Struct({
  item: Schema.optionalKey(Schema.String.annotate({ description: 'First Value' })),
  items: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: 'All Values' })),
  status: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Success' })),
}).annotate({ jsonSchemaExamples: [{ item: 'string', items: ['string'], status: false }] })

export type OutputCollectionString = Schema.Schema.Type<typeof OutputCollectionStringSchema>

export const OutputDateDifferenceSchema = Schema.Struct({
  days: Schema.optionalKey(Schema.Number.annotate({ description: 'Days' })),
  hours: Schema.optionalKey(Schema.Number.annotate({ description: 'Hours' })),
  milliseconds: Schema.optionalKey(Schema.Number.annotate({ description: 'Milliseconds' })),
  minutes: Schema.optionalKey(Schema.Number.annotate({ description: 'Minutes' })),
  months: Schema.optionalKey(Schema.Number.annotate({ description: 'Months' })),
  ticks: Schema.optionalKey(Schema.Number.annotate({ description: 'Ticks' })),
  totalDays: Schema.optionalKey(Schema.Number.annotate({ description: 'Total Days' })),
  totalHours: Schema.optionalKey(Schema.Number.annotate({ description: 'Total Hours' })),
  totalMilliseconds: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total Milliseconds' }),
  ),
  totalMinutes: Schema.optionalKey(Schema.Number.annotate({ description: 'Total Minutes' })),
  totalMonths: Schema.optionalKey(Schema.Number.annotate({ description: 'Total Months' })),
  totalSeconds: Schema.optionalKey(Schema.Number.annotate({ description: 'Total Seconds' })),
  totalYears: Schema.optionalKey(Schema.Number.annotate({ description: 'Total Years' })),
  years: Schema.optionalKey(Schema.Number.annotate({ description: 'Years' })),
}).annotate({
  jsonSchemaExamples: [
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

export type OutputDateDifference = Schema.Schema.Type<typeof OutputDateDifferenceSchema>

export const OutputDateInfoSchema = Schema.Struct({
  DayOfWeek: Schema.optionalKey(Schema.Number.annotate({ description: 'DayOfWeek' })),
  DayOfYear: Schema.optionalKey(Schema.Number.annotate({ description: 'DayOfYear' })),
  MinutesInDay: Schema.optionalKey(Schema.Number.annotate({ description: 'MinutesInDay' })),
  SecondsInDay: Schema.optionalKey(Schema.Number.annotate({ description: 'SecondsInDay' })),
  Ticks: Schema.optionalKey(Schema.Number.annotate({ description: 'Ticks' })),
  WeekOfYear: Schema.optionalKey(Schema.Number.annotate({ description: 'WeekOfYear' })),
}).annotate({
  jsonSchemaExamples: [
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

export type OutputDateInfo = Schema.Schema.Type<typeof OutputDateInfoSchema>

export const OutputFileByteSchema = Schema.Struct({
  result: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/),
    ).annotate({ description: 'Result' }),
  ),
}).annotate({ jsonSchemaExamples: [{ result: 'Base64 encoded string (byte array)' }] })

export type OutputFileByte = Schema.Schema.Type<typeof OutputFileByteSchema>

export const OutputMarketIndexSchema = Schema.Struct({
  adj_close: Schema.optionalKey(Schema.Number.annotate({ description: 'Adjusted close value' })),
  adj_high: Schema.optionalKey(Schema.Number.annotate({ description: 'Adjusted high value' })),
  adj_low: Schema.optionalKey(Schema.Number.annotate({ description: 'Adjusted low value' })),
  adj_open: Schema.optionalKey(Schema.Number.annotate({ description: 'Adjusted open value' })),
  adj_volume: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Adjusted trading volume' }),
  ),
  close: Schema.optionalKey(Schema.Number.annotate({ description: 'Close value' })),
  date: Schema.optionalKey(Schema.String.annotate({ description: 'Date' })),
  exchange: Schema.optionalKey(Schema.String.annotate({ description: 'Market exchange' })),
  high: Schema.optionalKey(Schema.Number.annotate({ description: 'High value' })),
  low: Schema.optionalKey(Schema.Number.annotate({ description: 'Low value' })),
  open: Schema.optionalKey(Schema.Number.annotate({ description: 'Open value' })),
  symbol: Schema.optionalKey(Schema.String.annotate({ description: 'Index symbol' })),
  volume: Schema.optionalKey(Schema.Number.annotate({ description: 'Trading volume' })),
}).annotate({
  jsonSchemaExamples: [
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

export type OutputMarketIndex = Schema.Schema.Type<typeof OutputMarketIndexSchema>

export const OutputMultiCollectionSchema = Schema.Struct({
  result1: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'First collection result' }),
  ),
  result2: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Second collection result' }),
  ),
}).annotate({ jsonSchemaExamples: [{ result1: ['a', 'b', 'c'], result2: ['d', 'e', 'f'] }] })

export type OutputMultiCollection = Schema.Schema.Type<typeof OutputMultiCollectionSchema>

export const OutputNumberSchema = Schema.Struct({
  result: Schema.optionalKey(Schema.Number.annotate({ description: 'Result' })),
}).annotate({ jsonSchemaExamples: [{ result: 1 }] })

export type OutputNumber = Schema.Schema.Type<typeof OutputNumberSchema>

export const OutputStockPriceSchema = Schema.Struct({
  result: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        close: Schema.optionalKey(Schema.Number.annotate({ description: 'Close' })),
        date: Schema.optionalKey(Schema.String.annotate({ description: 'Date' })),
        exchange: Schema.optionalKey(Schema.String.annotate({ description: 'Stock exchange' })),
        high: Schema.optionalKey(Schema.Number.annotate({ description: 'High' })),
        low: Schema.optionalKey(Schema.Number.annotate({ description: 'Low' })),
        open: Schema.optionalKey(Schema.Number.annotate({ description: 'Open' })),
        symbol: Schema.optionalKey(Schema.String.annotate({ description: 'Ticker symbol' })),
        volume: Schema.optionalKey(Schema.Number.annotate({ description: 'Volume' })),
      }),
    ).annotate({ description: 'Stock price information' }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type OutputStockPrice = Schema.Schema.Type<typeof OutputStockPriceSchema>

export const OutputStringSchema = Schema.Struct({
  result: Schema.optionalKey(Schema.String.annotate({ description: 'Result' })),
}).annotate({ jsonSchemaExamples: [{ result: 'string' }] })

export type OutputString = Schema.Schema.Type<typeof OutputStringSchema>

export const OutputStringArraySchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: 'data' })),
}).annotate({ jsonSchemaExamples: [{ data: ['string'] }] })

export type OutputStringArray = Schema.Schema.Type<typeof OutputStringArraySchema>

export const ApiKeyHeaderSecurityScheme = { in: 'header', name: 'X-IBM-Client-Id', type: 'apiKey' }

export const postAddToCollectionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCollectionModifySchema),
  response: Schema.toStandardSchemaV1(OutputCollectionResultSchema),
})

export const postCSVtoJSONHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCsvConversionJSONSchema),
  response: Schema.toStandardSchemaV1(OutputStringSchema),
})

export const postCalculateAbsoluteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCalculateNumberSchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postCalculateAdditionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCalculateNumbersSchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postCalculateAverageHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCalculateSeriesSchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postCalculateCosineHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCalculateNumberSchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postCalculateDivisionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCalculateNumbersSchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postCalculateLogarithmHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCalculateNumberSchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postCalculateMedianHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCalculateSeriesSchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postCalculateMinMaxHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCalculateMinMaxSchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postCalculateModuloHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCalculateNumbersSchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postCalculateMultiplicationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCalculateNumbersSchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postCalculateNthRootHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCalculateNumbersSchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postCalculatePowerHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCalculatePowerSchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postCalculateSineHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCalculateNumberSchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postCalculateSquareRootHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCalculateNumberSchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postCalculateSubtractionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCalculateNumbersSchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postCalculateSumHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCalculateSeriesSchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postCalculateTangentHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCalculateNumberSchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postCalculateVarianceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCalculateSeriesSchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postCollectionContainsNumberHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCollectionSearchNumericSchema),
  response: Schema.toStandardSchemaV1(OutputCollectionNumberSchema),
})

export const postCollectionContainsStringHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCollectionSearchSchema),
  response: Schema.toStandardSchemaV1(OutputCollectionStringSchema),
})

export const postCollectionEndsWithStringHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCollectionSearchSchema),
  response: Schema.toStandardSchemaV1(OutputCollectionStringSchema),
})

export const postCollectionStartsWithStringHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCollectionSearchSchema),
  response: Schema.toStandardSchemaV1(OutputCollectionStringSchema),
})

export const postCollectionToJSONHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCollectionConversionSchema),
  response: Schema.toStandardSchemaV1(OutputStringSchema),
})

export const postCollectionToXMLHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCollectionConversionXMLSchema),
  response: Schema.toStandardSchemaV1(OutputStringSchema),
})

export const postCompareStringsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputStringComparisonSchema),
  response: Schema.toStandardSchemaV1(OutputStringSchema),
})

export const postContainsStringHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputStringContainsSchema),
  response: Schema.toStandardSchemaV1(OutputStringSchema),
})

export const postConvertAngleHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputConvertAngleSchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postConvertAreaHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputConvertAreaSchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postConvertCaseHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCaseConversionSchema),
  response: Schema.toStandardSchemaV1(OutputStringSchema),
})

export const postConvertCurrencyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCurrencyConversionSchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postConvertDistanceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputConvertDistanceSchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postConvertDurationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputConvertDurationSchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postConvertEnergyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputConvertEnergySchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postConvertImageHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.instanceOf(File).annotate({ description: 'Source image file' }),
      format: Schema.Literals(['PNG', 'JPG', 'GIF', 'BMP', 'TIF'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('PNG')))
        .annotate({ description: 'Output file format' }),
    }),
  ),
})

export const postConvertPowerHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputConvertPowerSchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postConvertSpeedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputConvertSpeedSchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postConvertTemperatureHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputConvertTemperatureSchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postConvertVolumeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputConvertVolumeSchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postConvertWeightHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputConvertWeightSchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postCountCollectionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCollectionCountSchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postCropImageHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      Height: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ description: 'Height (Y-axis down, negative to reverse)' }),
      Width: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ description: 'Width (X-axis right, negative to reverse)' }),
      file: Schema.instanceOf(File).annotate({ description: 'Source image file' }),
      position: Schema.Literals([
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('TopLeft')))
        .annotate({
          description: 'Crop start position (use negative values to reverse crop area)',
        }),
    }),
  ),
})

export const postDateTimeDifferenceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputDateTimeDifferenceSchema),
  response: Schema.toStandardSchemaV1(OutputDateDifferenceSchema),
})

export const postDateTimeInfoHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputDateTimeInfoSchema),
  response: Schema.toStandardSchemaV1(OutputDateInfoSchema),
})

export const postDecodeStringHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      source: Schema.String.annotate({ description: 'Encoded string variable or text value' }),
    }).annotate({ jsonSchemaExamples: [{ source: 'VGhlIGJyb3duIGNvdw==' }] }),
  ),
  response: Schema.toStandardSchemaV1(OutputStringSchema),
})

export const postEncodeStringHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputStringSchema),
  response: Schema.toStandardSchemaV1(OutputStringSchema),
})

export const postFileToStringHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.instanceOf(File).annotate({ description: 'Source file (10MB limit)' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OutputStringSchema),
})

export const postFilterCollectionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCollectionFilterSchema),
  response: Schema.toStandardSchemaV1(OutputCollectionResultSchema),
})

export const postFlipImageHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.instanceOf(File).annotate({ description: 'Source image file' }),
      orientation: Schema.Literals(['Horizontal', 'Vertical'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('Horizontal')))
        .annotate({ description: 'Horizontal or Vertical' }),
    }),
  ),
})

export const postFormatCurrencyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCurrencyFormatSchema),
  response: Schema.toStandardSchemaV1(OutputStringSchema),
})

export const postFormatDateTimeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputDateTimeFormatSchema),
  response: Schema.toStandardSchemaV1(OutputStringSchema),
})

export const postGenerateGuidHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputGenerateUniqueIDSchema),
  response: Schema.toStandardSchemaV1(OutputStringSchema),
})

export const postGenerateHashHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputGenerateHashSchema),
  response: Schema.toStandardSchemaV1(OutputStringSchema),
})

export const postGenerateQRCodeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputQRCodeSchema),
})

export const postJSONtoCSVHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputJsonConversionCSVSchema),
  response: Schema.toStandardSchemaV1(OutputStringSchema),
})

export const postJSONtoHTMLHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputJsonConversionHTMLSchema),
  response: Schema.toStandardSchemaV1(OutputStringSchema),
})

export const postJSONtoXMLHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputJsonConversionXMLSchema),
  response: Schema.toStandardSchemaV1(OutputStringSchema),
})

export const postJoinStringsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputJoinStringsSchema),
  response: Schema.toStandardSchemaV1(OutputStringSchema),
})

export const postMarketIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputMarketIndexSchema),
  response: Schema.toStandardSchemaV1(OutputMarketIndexSchema),
})

export const postQueryJSONHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputDataQuerySchema),
  response: Schema.toStandardSchemaV1(OutputStringSchema),
})

export const postQueryXMLHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputDataQuerySchema),
  response: Schema.toStandardSchemaV1(OutputStringSchema),
})

export const postRandomNumberHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputNumberRangeSchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postRedactStringHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputRedactStringSchema),
  response: Schema.toStandardSchemaV1(OutputStringSchema),
})

export const postRemoveFromCollectionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCollectionModifySchema),
  response: Schema.toStandardSchemaV1(OutputCollectionResultSchema),
})

export const postReplaceStringHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputReplaceStringSchema),
  response: Schema.toStandardSchemaV1(OutputStringSchema),
})

export const postReplaceValuesInCollectionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCollectionReplaceSchema),
  response: Schema.toStandardSchemaV1(OutputCollectionResultSchema),
})

export const postResizeImageHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      algorithm: Schema.Literals([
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('Bicubic (default)')))
        .annotate({ description: 'Optimize output quality of the target image' }),
      file: Schema.instanceOf(File).annotate({ description: 'Source image file' }),
      height: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Image height (pixels or percent)' }),
      ),
      units: Schema.Literals(['Pixels', 'Percent'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('Pixels')))
        .annotate({ description: 'Image adjustment units' }),
      width: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Image width (pixels or percent)' }),
      ),
    }),
  ),
})

export const postRotateImageHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      degrees: Schema.String.annotate({ description: 'Number of degrees' }),
      file: Schema.instanceOf(File).annotate({ description: 'Source image file' }),
    }),
  ),
})

export const postRoundNumberHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCalculateNumberSchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postShortenLinkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      source: Schema.String.annotate({ description: 'String variable or text value' }),
    }).annotate({
      jsonSchemaExamples: [
        { source: 'http://www.somewebsite.com/path1/path2?query1=value&query2=value' },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(OutputStringSchema),
})

export const postSortCollectionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCollectionSortSchema),
  response: Schema.toStandardSchemaV1(OutputCollectionResultSchema),
})

export const postSpeechToTextHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.instanceOf(File).annotate({
        description: 'Source audio file (WAV, MP3, AAC, M4A)',
      }),
      language: Schema.Literals([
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('English (United States)')))
        .annotate({ description: 'Language of audio input' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OutputStringSchema),
})

export const postSplitCollectionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCollectionSplitSchema),
  response: Schema.toStandardSchemaV1(OutputMultiCollectionSchema),
})

export const postSplitStringHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputSplitStringSchema),
  response: Schema.toStandardSchemaV1(OutputStringArraySchema),
})

export const postStandardDeviationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputCalculateSeriesSchema),
  response: Schema.toStandardSchemaV1(OutputNumberSchema),
})

export const postStockPricesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputStockPricesSchema),
  response: Schema.toStandardSchemaV1(OutputStockPriceSchema),
})

export const postStringToFileHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputStringToFileSchema),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const postTextToSpeechHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputTextToSpeechSchema),
})

export const postTranslateStringHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputTranslateStringSchema),
  response: Schema.toStandardSchemaV1(OutputStringSchema),
})

export const postTrimStringHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputTrimStringSchema),
  response: Schema.toStandardSchemaV1(OutputStringSchema),
})

export const postURLDecodeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      source: Schema.String.annotate({ description: 'Encoded string variable or text value' }),
    }).annotate({ jsonSchemaExamples: [{ source: 'The%20brown%20cow' }] }),
  ),
  response: Schema.toStandardSchemaV1(OutputStringSchema),
})

export const postURLEncodeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputStringSchema),
  response: Schema.toStandardSchemaV1(OutputStringSchema),
})

export const postValidateEmailHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      source: Schema.String.annotate({ description: 'String variable or text value' }),
    }).annotate({ jsonSchemaExamples: [{ source: 'some user @ bademail-com' }] }),
  ),
  response: Schema.toStandardSchemaV1(OutputStringSchema),
})

export const postVerifyHashHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputVerifyHashSchema),
  response: Schema.toStandardSchemaV1(OutputBooleanSchema),
})

export const postWatermarkImageHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      color: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('000000'))).annotate({
        description: 'Text color hex value',
      }),
      file: Schema.instanceOf(File).annotate({ description: 'Source image file' }),
      font: Schema.Literals([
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('Arial')))
        .annotate({ description: 'Text font' }),
      horizontal: Schema.Literals(['Left', 'Center', 'Right'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('Center')))
        .annotate({ description: 'Horizontal alignment' }),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ description: 'Font size (points)' }),
      text: Schema.String.annotate({ description: 'Watermark text' }),
      vertical: Schema.Literals(['Top', 'Center', 'Bottom'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('Center')))
        .annotate({ description: 'Vertical alignment' }),
    }),
  ),
})

export const postWorldTimeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputDateTimeConversionSchema),
  response: Schema.toStandardSchemaV1(OutputStringSchema),
})

export const postXMLtoJSONHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InputXmlConversionJSONSchema),
  response: Schema.toStandardSchemaV1(OutputStringSchema),
})
