import { t } from 'elysia'

export const InputCalculateMinMaxSchema = t.Object(
  {
    input: t.Array(t.Number(), { description: 'Colllection of values to calculate' }),
    type: t.UnionEnum(['Minimum', 'Maximum'], {
      description: 'Minimum or Maximum',
      default: 'Minimum',
    }),
  },
  { example: { input: [1, 2, 3, 4, 5], type: 'Minimum' } },
)

export const InputCalculateNumberSchema = t.Object(
  {
    decimals: t.Number({ minimum: 0, description: 'Round to number of decimal places' }),
    input: t.Number({ description: 'Numeric value to calculate' }),
  },
  { example: { decimals: 2, input: 0.195928 } },
)

export const InputCalculateNumbersSchema = t.Object(
  {
    decimals: t.Number({ minimum: 0, description: 'Round to number of decimal places' }),
    input: t.Number({ description: 'Numeric value' }),
    value: t.Number({ description: 'Addend, subtrahend, factor, divisor or radicand' }),
  },
  { example: { decimals: 2, input: 4, value: 2 } },
)

export const InputCalculatePowerSchema = t.Object(
  {
    decimals: t.Number({ minimum: 0, description: 'Round to number of decimal places' }),
    input: t.Number({ description: 'Number to raise' }),
    power: t.Number({ description: 'Power' }),
  },
  { example: { decimals: 2, input: 5.53, power: 4 } },
)

export const InputCalculateSeriesSchema = t.Object(
  {
    decimals: t.Number({ minimum: 0, description: 'Round to number of decimal places' }),
    input: t.Array(t.Number(), { description: 'Colllection of values to calculate' }),
  },
  { example: { decimals: 2, input: [1, 2, 3, 4, 5] } },
)

export const InputCaseConversionSchema = t.Object(
  {
    alphacase: t.UnionEnum(['Upper', 'Lower', 'Title'], {
      description: 'Case of conversion result',
      default: undefined,
    }),
    input: t.String({ description: 'String containing the text to convert' }),
  },
  { example: { alphacase: 'Upper', input: 'the brown cow' } },
)

export const InputCollectionConversionSchema = t.Object(
  {
    input: t.Array(t.String(), { description: 'Collection containing strings to convert' }),
    name: t.String({ description: 'Collection name' }),
  },
  { example: { input: ['a', 'b', 'c', 'd', 'e'], name: 'Items' } },
)

export const InputCollectionConversionXMLSchema = t.Object(
  {
    child: t.String({ description: 'Name of child XML node(s)' }),
    input: t.Array(t.String(), { description: 'Collection containing strings to convert' }),
    root: t.String({ description: 'Name of root XML node' }),
  },
  { example: { child: 'Item', input: ['a', 'b', 'c', 'd', 'e'], root: 'Items' } },
)

export const InputCollectionCountSchema = t.Object(
  { input: t.Array(t.String(), { description: 'Collection of items to count' }) },
  { example: { input: ['a', 'd', 'c', 'b', 'e'] } },
)

export const InputCollectionFilterSchema = t.Object(
  {
    input: t.Array(t.String(), { description: 'Collection of strings to filter' }),
    keywords: t.String({ description: 'Keywords (separate multiple values with commas)' }),
    match: t.UnionEnum(['Any', 'All', 'None'], { description: 'Match type', default: 'Any' }),
  },
  {
    example: { input: ['the cow', 'jumped over', 'the moon'], keywords: 'cow,moon', match: 'Any' },
  },
)

export const InputCollectionModifySchema = t.Object(
  {
    index: t.Optional(
      t.String({
        description: 'Index position for operation (leave blank to specify end of collection)',
      }),
    ),
    input: t.Array(t.String(), { description: 'Collection of values or objects to modify' }),
    item: t.Optional(
      t.String({ description: 'Item (for multiple items, leave blank and use Items)' }),
    ),
    items: t.Optional(
      t.Array(t.String(), {
        description: 'Items (Collection, for a single item leave blank and use Item)',
      }),
    ),
  },
  { example: { index: '0', input: ['a', 'b', 'c'], item: 'd', items: '' } },
)

export const InputCollectionReplaceSchema = t.Object(
  {
    ignoreCase: t.Union([t.Literal(true), t.Literal(false)], {
      description: 'Ignore case',
      default: true,
    }),
    input: t.Array(t.String(), { description: 'Collection of strings' }),
    match: t.String({ description: 'Match value' }),
    replacement: t.String({ description: 'Replacement value' }),
  },
  {
    example: {
      ignoreCase: true,
      input: ['the brown cow', 'jumped over', 'the brown dog'],
      match: 'Brown',
      replacement: 'spotted',
    },
  },
)

export const InputCollectionSearchSchema = t.Object(
  {
    ignorecase: t.Optional(
      t.Union([t.Literal(true), t.Literal(false)], {
        description: 'Ignore case when performing comparison',
      }),
    ),
    input: t.Array(t.String(), { description: 'Collection of strings to search' }),
    match: t.String({ description: 'Text to match' }),
    trim: t.Optional(
      t.Union([t.Literal(true), t.Literal(false)], {
        description: 'Trim white space from comparison string',
      }),
    ),
  },
  { example: { ignorecase: true, input: ['the', 'brown', 'cow '], match: 'cow', trim: true } },
)

export const InputCollectionSearchNumericSchema = t.Object(
  {
    input: t.Array(t.Number(), { description: 'Collection of strings to search' }),
    match: t.Number({ description: 'Number to match' }),
    type: t.Optional(
      t.UnionEnum(['Integer', 'Decimal'], {
        description: 'Type of number - integer or decimal',
        default: 'Integer',
      }),
    ),
  },
  {
    example: { input: [1.25, 10.5, 20.75, 51.25, 119.6, 301.25], match: '1.25,', type: 'Decimal' },
  },
)

export const InputCollectionSortSchema = t.Object(
  {
    input: t.Array(t.String(), { description: 'Collection of strings to sort' }),
    order: t.UnionEnum(['Ascending', 'Descending'], {
      description: 'Sort order',
      default: 'Ascending',
    }),
  },
  { example: { input: ['a', 'd', 'c', 'b', 'e'], order: 'Ascending' } },
)

export const InputCollectionSplitSchema = t.Object(
  {
    index: t.Optional(
      t.String({ description: 'Index location to split (leave empty to use Match value)' }),
    ),
    input: t.Array(t.String(), { description: 'Collection of items to split' }),
    match: t.Optional(
      t.String({
        description: 'String to match (explicit, case-insensitive, leave empty to use Index)',
      }),
    ),
  },
  { example: { index: '', input: ['the cow', 'jumped over', 'the moon'], match: 'jumped over' } },
)

export const InputConvertAngleSchema = t.Object(
  {
    input: t.Number(),
    source: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    target: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  },
  { example: { input: 16.036844, source: 'Arcminute', target: 'Arcsecond' } },
)

export const InputConvertAreaSchema = t.Object(
  {
    input: t.Number(),
    source: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    target: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  },
  { example: { input: 0.416714, source: 'Acre', target: 'SquareFoot' } },
)

export const InputConvertDistanceSchema = t.Object(
  {
    input: t.Number(),
    source: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    target: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  },
  { example: { input: 0.525505, source: 'Meter', target: 'Foot' } },
)

export const InputConvertDurationSchema = t.Object(
  {
    input: t.Number(),
    source: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    target: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  },
  { example: { input: 0.66375, source: 'Day', target: 'Hour' } },
)

export const InputConvertEnergySchema = t.Object(
  {
    input: t.Number(),
    source: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    target: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  },
  { example: { input: 0.397155, source: 'Calorie', target: 'Joule' } },
)

export const InputConvertPowerSchema = t.Object(
  {
    input: t.Number(),
    source: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    target: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  },
  { example: { input: 0.866107, source: 'Gigawatt', target: 'Kilowatt' } },
)

export const InputConvertSpeedSchema = t.Object(
  {
    input: t.Number(),
    source: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    target: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  },
  { example: { input: 0.278054, source: 'Knot', target: 'MilePerHour' } },
)

export const InputConvertTemperatureSchema = t.Object(
  {
    input: t.Number(),
    source: t.UnionEnum(['Celsius', 'Fahrenheit', 'Newton', 'Kelvin'], { default: undefined }),
    target: t.UnionEnum(['Celsius', 'Fahrenheit', 'Newton', 'Kelvin'], { default: undefined }),
  },
  { example: { input: 10, source: 'Celsius', target: 'Fahrenheit' } },
)

export const InputConvertVolumeSchema = t.Object(
  {
    input: t.Number(),
    source: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    target: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  },
  { example: { input: 1.5, source: 'CubicFoot', target: 'CubicMeter' } },
)

export const InputConvertWeightSchema = t.Object(
  {
    input: t.Number(),
    source: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    target: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  },
  { example: { input: 5.7, source: 'Gram', target: 'Ounce' } },
)

export const InputCsvConversionJSONSchema = t.Object(
  {
    header: t.Boolean({ description: 'Include header row', default: true }),
    input: t.String({ description: 'CSV string' }),
  },
  {
    example: {
      header: true,
      input: 'Property1,Property2,Property3\r\nvalue,value,value\r\nvalue,value,value',
    },
  },
)

export const InputCurrencyConversionSchema = t.Object(
  {
    input: t.Number({ description: 'Amount to convert' }),
    source: t.UnionEnum(
      [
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
      ],
      { default: 'USD' },
    ),
    target: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  },
  { example: { input: 100.25, source: 'USD', target: 'CAD' } },
)

export const InputCurrencyFormatSchema = t.Object(
  {
    input: t.Number({ description: 'Amount to format' }),
    target: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  },
  { example: { input: 10980.79, target: 'GBP' } },
)

export const InputDataQuerySchema = t.Object(
  {
    input: t.String({ description: 'XML or JSON string' }),
    query: t.String({ description: 'XPath or JSONPath query' }),
  },
  {
    example: {
      input: '{"properties": [{"name":"ID","value":"1234"},{"name":"Title","value":"Some Title"}]}',
      query: '$.properties[?(@.name == "ID")].value',
    },
  },
)

export const InputDateTimeConversionSchema = t.Object(
  {
    format: t.Optional(
      t.String({ description: "Display format (defaults to 'yyyy-MM-dd HH:mm:ss')" }),
    ),
    input: t.String({ description: 'Source date and time' }),
    source: t.UnionEnum(
      [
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
      ],
      {
        default:
          'GMT Standard Time - (GMT) Greenwich Mean Time : Dublin, Edinburgh, Lisbon, London',
      },
    ),
    target: t.UnionEnum(
      [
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
      ],
      {
        default:
          'GMT Standard Time - (GMT) Greenwich Mean Time : Dublin, Edinburgh, Lisbon, London',
      },
    ),
  },
  {
    example: {
      format: 'yyyy-MM-dd HH:mm:ss',
      input: '03/10/2010 09:00:00',
      source: 'GMT Standard Time - (GMT) Greenwich Mean Time : Dublin, Edinburgh, Lisbon, London',
      target: 'Central Standard Time - (GMT-06:00) Central Time (US & Canada)',
    },
  },
)

export const InputDateTimeDifferenceSchema = t.Object(
  {
    dateTime1: t.String({ description: 'First date/time value' }),
    dateTime2: t.String({ description: 'Second date/time value' }),
  },
  { example: { dateTime1: '1/1/2010 12:37:19', dateTime2: '3/15/2011 14:27:49' } },
)

export const InputDateTimeFormatSchema = t.Object(
  {
    culture: t.UnionEnum(
      [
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
      ],
      { description: 'Language culture', default: 'en-US' },
    ),
    format: t.String({ description: 'Output format' }),
    input: t.String({ description: 'Source date and time' }),
  },
  { example: { culture: 'en-GB', format: 'ddd', input: '03/10/2010 00:00:00' } },
)

export const InputDateTimeInfoSchema = t.Object(
  {
    culture: t.UnionEnum(
      [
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
      ],
      { description: 'Language culture', default: 'en-US' },
    ),
    input: t.String({ description: 'Source date and time' }),
  },
  { example: { culture: 'en-GB', input: '03/10/2010 09:00:00' } },
)

export const InputGenerateHashSchema = t.Object(
  {
    algorithm: t.UnionEnum(['MD5', 'SHA1', 'SHA256', 'SHA384', 'SHA512'], {
      description: 'Hash algorithm',
      default: undefined,
    }),
    input: t.String({ description: 'Hash source string' }),
  },
  { example: { algorithm: 'SHA256', source: 'text to hash' } },
)

export const InputGenerateUniqueIDSchema = t.Object(
  {
    uppercase: t.Union([t.Literal(true), t.Literal(false)], {
      description: 'All uppercase alpha characters',
    }),
  },
  { example: { uppercase: true } },
)

export const InputJoinStringsSchema = t.Object(
  {
    input: t.Array(t.String(), { description: 'Collection of strings to be joined' }),
    lower: t.Union([t.Literal(true), t.Literal(false)], {
      description: 'Convert strings in collection to lowercase',
    }),
    separator: t.String({ description: 'Separator character' }),
    trim: t.Union([t.Literal(true), t.Literal(false)], {
      description: 'Trim strings in collection',
    }),
  },
  { example: { input: ['The', 'brown', 'cow'], lower: true, separator: ';', trim: true } },
)

export const InputJsonConversionCSVSchema = t.Object(
  {
    header: t.Boolean({ description: 'Include header row', default: true }),
    input: t.String({ description: 'JSON array object' }),
    omit: t.Optional(t.String({ description: 'Columns to omit (comma separated)' })),
    order: t.Optional(t.String({ description: 'Column order (comma separated)' })),
  },
  {
    example: {
      header: true,
      input: [{ property1: 'value' }, { property2: 'value' }, { property3: 'value' }],
      omit: 'property1',
      order: 'property3,property2',
    },
  },
)

export const InputJsonConversionHTMLSchema = t.Object(
  {
    alternate: t.Optional(t.String({ description: 'Alternate header row markup' })),
    attributes: t.Optional(
      t.String({ description: 'Optional table attributes (single quoted values)' }),
    ),
    header: t.Boolean({ description: 'Include header row', default: true }),
    input: t.String({ description: 'JSON array object' }),
    omit: t.Optional(t.String({ description: 'Columns to omit (comma separated)' })),
    order: t.Optional(t.String({ description: 'Column order (comma separated)' })),
  },
  {
    example: {
      alternate: '<tr><th>Property 3</th><th>Property 2</th></tr>',
      attributes: "style='width:100%;text-align:center;'",
      header: false,
      input: [{ property1: 'value' }, { property2: 'value' }, { property3: 'value' }],
      omit: 'property1',
      order: 'property3,property2',
    },
  },
)

export const InputJsonConversionXMLSchema = t.Object(
  {
    input: t.String({ description: 'JSON array object' }),
    root: t.String({ description: 'Name of root node' }),
  },
  {
    example: {
      input: '{"property1":"value","property2":"value","property3":"value"}',
      root: 'Properties',
    },
  },
)

export const InputMarketIndexSchema = t.Object(
  {
    date: t.Optional(
      t.String({ description: 'Date (yyyy-MM-dd, leave empty for last trading day)' }),
    ),
    symbol: t.UnionEnum(
      [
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
      ],
      { description: 'Market index', default: undefined },
    ),
  },
  { example: { date: '2020-10-07T00:00:00.000Z', symbol: 'DJI.INDX' } },
)

export const InputNumberRangeSchema = t.Object(
  {
    end: t.Number({ minimum: 0, description: 'End of range' }),
    start: t.Number({ minimum: 0, description: 'Start of range' }),
  },
  { example: { end: 1000000, start: 1 } },
)

export const InputQRCodeSchema = t.Object(
  {
    input: t.String({ description: 'Text value(s) (vertical bar delimited by type)' }),
    payload: t.UnionEnum(
      [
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
      ],
      { description: 'Payload type', default: 'Plain Text (string)' },
    ),
  },
  { example: { input: 'someone@example.com|Test message|This is a test.', payload: 'Mail' } },
)

export const InputRedactStringSchema = t.Object(
  {
    regex: t.Optional(t.String({ description: 'Regular expression pattern for matching strings' })),
    source: t.String({ description: 'String containing the complete text' }),
    value: t.Optional(t.String({ description: 'Individual string to redact' })),
    values: t.Optional(t.Array(t.String(), { description: 'Collection of strings to redact' })),
  },
  {
    example: {
      regex: '[A-Za-z]{5}',
      source: 'The brown cow',
      value: 'brown',
      values: ['The', 'brown', 'cow'],
    },
  },
)

export const InputReplaceStringSchema = t.Object(
  {
    replacement: t.String({ description: 'Replacement text' }),
    source: t.String({ description: 'String containing the text to be replaced' }),
    value: t.String({ description: 'Text to replace' }),
  },
  { example: { replacement: 'dog', source: 'The brown cow', value: 'cow' } },
)

export const InputSplitStringSchema = t.Object(
  {
    characters: t.String({
      description: 'One or more characters that will be used to split the text',
    }),
    input: t.String({ description: 'Text to split' }),
  },
  { example: { characters: ',', input: 'The,brown,cow' } },
)

export const InputStockPricesSchema = t.Object(
  {
    date: t.Optional(t.String({ description: 'Date (yyyy-MM-dd, leave empty for latest)' })),
    exchange: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Stock exchange', default: undefined },
      ),
    ),
    symbols: t.String({ description: 'Stock ticker symbols (comma-separated, max 20)' }),
  },
  {
    example: {
      date: '2020-10-07T00:00:00.000Z',
      exchange: 'XNYS (New York Stock Exchange)',
      symbols: 'MMM,CVX',
    },
  },
)

export const InputStringSchema = t.Object(
  { source: t.String({ description: 'String variable or text value' }) },
  { example: { source: 'The brown cow' } },
)

export const InputStringComparisonSchema = t.Object(
  {
    compare: t.String({ description: 'Comparison string' }),
    input: t.String({ description: 'Original string' }),
    lower: t.Union([t.Literal(true), t.Literal(false)], {
      description: 'Convert strings to lowercase before comparison',
    }),
    trim: t.Union([t.Literal(true), t.Literal(false)], {
      description: 'Trim strings before comparison',
    }),
  },
  { example: { compare: 'dog', input: 'Cow', lower: true, trim: true } },
)

export const InputStringContainsSchema = t.Object(
  {
    find: t.String({ description: 'Text to match' }),
    input: t.String({ description: 'Text to search' }),
    lower: t.Union([t.Literal(true), t.Literal(false)], {
      description: 'Convert strings to lowercase',
    }),
  },
  { example: { find: 'cow', input: 'The brown cow', lower: true } },
)

export const InputStringToFileSchema = t.Object(
  {
    extension: t.UnionEnum(['TXT', 'CSV', 'HTML', 'XML', 'CSS', 'JSON', 'JS'], {
      description: 'File extension',
      default: 'TXT',
    }),
    filename: t.String({ description: 'Name of file (without extension)' }),
    input: t.String({ description: 'Text string (body of file)' }),
  },
  { example: { extension: 'TXT', filename: 'Test', input: 'This is a test.' } },
)

export const InputTextToSpeechSchema = t.Object(
  {
    text: t.String({ description: 'Text to convert (10,000 characters max)' }),
    type: t.UnionEnum(['PlainText', 'SSML'], {
      description: 'Text or file type',
      default: 'PlainText',
    }),
    voice: t.UnionEnum(
      [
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
      ],
      {
        description: 'Voice locale (must match language of input text)',
        default: 'en-US, Aria (Female)',
      },
    ),
  },
  { example: { text: 'This is sample text.', type: 'PlainText', voice: 'en-US, Aria (Female)' } },
)

export const InputTranslateStringSchema = t.Object(
  {
    input: t.String({ description: 'String containing the text to be translated' }),
    language: t.UnionEnum(
      [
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
      ],
      { description: 'Translation language', default: undefined },
    ),
  },
  { example: { input: 'The brown cow', language: 'German' } },
)

export const InputTrimStringSchema = t.Object(
  {
    source: t.String({ description: 'String containing the text to be trimmed' }),
    type: t.UnionEnum(['Start', 'End', 'Both'], {
      description: 'Type of white space to remove',
      default: undefined,
    }),
  },
  { example: { source: '  The brown cow  ', type: 'Both' } },
)

export const InputVerifyHashSchema = t.Object(
  {
    algorithm: t.UnionEnum(['MD5', 'SHA1', 'SHA256', 'SHA384', 'SHA512'], {
      description: 'Hash algorithm',
      default: undefined,
    }),
    hash: t.String({ description: 'Hashed result' }),
    input: t.String({ description: 'Original source string' }),
  },
  {
    example: {
      algorithm: 'SHA256',
      hash: 'a52b8248f023cebd33aeeddda695f60d2561c0c9',
      source: 'this is a really good test',
    },
  },
)

export const InputXmlConversionJSONSchema = t.Object(
  { input: t.String({ description: 'XML string' }) },
  { example: { input: '<properties><property1>value</property1></properties>' } },
)

export const OutputBooleanSchema = t.Object(
  { result: t.Optional(t.Boolean({ description: 'Result' })) },
  { example: { result: true } },
)

export const OutputCollectionNumberSchema = t.Object(
  {
    item: t.Optional(t.Number({ description: 'First Value' })),
    items: t.Optional(t.Array(t.Number(), { description: 'All Values' })),
    status: t.Optional(t.Boolean({ description: 'Success' })),
  },
  { example: { item: 1.25, items: [1.25, 2.5, 3.75], status: false } },
)

export const OutputCollectionResultSchema = t.Object(
  { result: t.Optional(t.Array(t.String(), { description: 'Modified collection result' })) },
  { example: { result: ['a', 'b', 'c'] } },
)

export const OutputCollectionStringSchema = t.Object(
  {
    item: t.Optional(t.String({ description: 'First Value' })),
    items: t.Optional(t.Array(t.String(), { description: 'All Values' })),
    status: t.Optional(t.Boolean({ description: 'Success' })),
  },
  { example: { item: 'string', items: ['string'], status: false } },
)

export const OutputDateDifferenceSchema = t.Object(
  {
    days: t.Optional(t.Number({ description: 'Days' })),
    hours: t.Optional(t.Number({ description: 'Hours' })),
    milliseconds: t.Optional(t.Number({ description: 'Milliseconds' })),
    minutes: t.Optional(t.Number({ description: 'Minutes' })),
    months: t.Optional(t.Number({ description: 'Months' })),
    ticks: t.Optional(t.Number({ description: 'Ticks' })),
    totalDays: t.Optional(t.Number({ format: 'double', description: 'Total Days' })),
    totalHours: t.Optional(t.Number({ format: 'double', description: 'Total Hours' })),
    totalMilliseconds: t.Optional(
      t.Number({ format: 'double', description: 'Total Milliseconds' }),
    ),
    totalMinutes: t.Optional(t.Number({ format: 'double', description: 'Total Minutes' })),
    totalMonths: t.Optional(t.Number({ format: 'double', description: 'Total Months' })),
    totalSeconds: t.Optional(t.Number({ format: 'double', description: 'Total Seconds' })),
    totalYears: t.Optional(t.Number({ format: 'double', description: 'Total Years' })),
    years: t.Optional(t.Number({ description: 'Years' })),
  },
  {
    example: {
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
  },
)

export const OutputDateInfoSchema = t.Object(
  {
    DayOfWeek: t.Optional(t.Number({ description: 'DayOfWeek' })),
    DayOfYear: t.Optional(t.Number({ description: 'DayOfYear' })),
    MinutesInDay: t.Optional(t.Number({ description: 'MinutesInDay' })),
    SecondsInDay: t.Optional(t.Number({ description: 'SecondsInDay' })),
    Ticks: t.Optional(t.Number({ description: 'Ticks' })),
    WeekOfYear: t.Optional(t.Number({ description: 'WeekOfYear' })),
  },
  {
    example: {
      DayOfWeek: 2,
      DayOfYear: 25,
      MinutesInDay: 359,
      SecondsInDay: 1234,
      Ticks: 1234567890,
      WeekOfYear: 10,
    },
  },
)

export const OutputFileByteSchema = t.Object(
  {
    result: t.Optional(
      t.String({
        format: 'byte',
        pattern: '^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$',
        description: 'Result',
      }),
    ),
  },
  { example: { result: 'Base64 encoded string (byte array)' } },
)

export const OutputMarketIndexSchema = t.Object(
  {
    adj_close: t.Optional(t.Number({ description: 'Adjusted close value' })),
    adj_high: t.Optional(t.Number({ description: 'Adjusted high value' })),
    adj_low: t.Optional(t.Number({ description: 'Adjusted low value' })),
    adj_open: t.Optional(t.Number({ description: 'Adjusted open value' })),
    adj_volume: t.Optional(t.Number({ description: 'Adjusted trading volume' })),
    close: t.Optional(t.Number({ description: 'Close value' })),
    date: t.Optional(t.String({ description: 'Date' })),
    exchange: t.Optional(t.String({ description: 'Market exchange' })),
    high: t.Optional(t.Number({ description: 'High value' })),
    low: t.Optional(t.Number({ description: 'Low value' })),
    open: t.Optional(t.Number({ description: 'Open value' })),
    symbol: t.Optional(t.String({ description: 'Index symbol' })),
    volume: t.Optional(t.Number({ description: 'Trading volume' })),
  },
  {
    example: {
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
  },
)

export const OutputMultiCollectionSchema = t.Object(
  {
    result1: t.Optional(t.Array(t.String(), { description: 'First collection result' })),
    result2: t.Optional(t.Array(t.String(), { description: 'Second collection result' })),
  },
  { example: { result1: ['a', 'b', 'c'], result2: ['d', 'e', 'f'] } },
)

export const OutputNumberSchema = t.Object(
  { result: t.Optional(t.Number({ description: 'Result' })) },
  { example: { result: 1 } },
)

export const OutputStockPriceSchema = t.Object(
  {
    result: t.Optional(
      t.Array(
        t.Object({
          close: t.Optional(t.Number({ description: 'Close' })),
          date: t.Optional(t.String({ description: 'Date' })),
          exchange: t.Optional(t.String({ description: 'Stock exchange' })),
          high: t.Optional(t.Number({ description: 'High' })),
          low: t.Optional(t.Number({ description: 'Low' })),
          open: t.Optional(t.Number({ description: 'Open' })),
          symbol: t.Optional(t.String({ description: 'Ticker symbol' })),
          volume: t.Optional(t.Number({ description: 'Volume' })),
        }),
        { description: 'Stock price information' },
      ),
    ),
  },
  {
    example: {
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
  },
)

export const OutputStringSchema = t.Object(
  { result: t.Optional(t.String({ description: 'Result' })) },
  { example: { result: 'string' } },
)

export const OutputStringArraySchema = t.Object(
  { data: t.Optional(t.Array(t.String(), { description: 'data' })) },
  { example: { data: ['string'] } },
)
