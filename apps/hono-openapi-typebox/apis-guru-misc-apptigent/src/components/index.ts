import { Type, type Static } from 'typebox'

export const InputCalculateMinMaxSchema = Type.Object(
  {
    input: Type.Array(Type.Number(), { description: 'Colllection of values to calculate' }),
    type: Type.Optional(
      Type.Union([Type.Literal('Minimum'), Type.Literal('Maximum')], {
        description: 'Minimum or Maximum',
        default: 'Minimum',
      }),
    ),
  },
  { ref: 'inputCalculateMinMax', examples: [{ input: [1, 2, 3, 4, 5], type: 'Minimum' }] },
)

export type InputCalculateMinMax = Static<typeof InputCalculateMinMaxSchema>

export const InputCalculateNumberSchema = Type.Object(
  {
    decimals: Type.Number({ minimum: 0, description: 'Round to number of decimal places' }),
    input: Type.Number({ description: 'Numeric value to calculate' }),
  },
  { ref: 'inputCalculateNumber', examples: [{ decimals: 2, input: 0.195928 }] },
)

export type InputCalculateNumber = Static<typeof InputCalculateNumberSchema>

export const InputCalculateNumbersSchema = Type.Object(
  {
    decimals: Type.Number({ minimum: 0, description: 'Round to number of decimal places' }),
    input: Type.Number({ description: 'Numeric value' }),
    value: Type.Number({ description: 'Addend, subtrahend, factor, divisor or radicand' }),
  },
  { ref: 'inputCalculateNumbers', examples: [{ decimals: 2, input: 4, value: 2 }] },
)

export type InputCalculateNumbers = Static<typeof InputCalculateNumbersSchema>

export const InputCalculatePowerSchema = Type.Object(
  {
    decimals: Type.Number({ minimum: 0, description: 'Round to number of decimal places' }),
    input: Type.Number({ description: 'Number to raise' }),
    power: Type.Number({ description: 'Power' }),
  },
  { ref: 'inputCalculatePower', examples: [{ decimals: 2, input: 5.53, power: 4 }] },
)

export type InputCalculatePower = Static<typeof InputCalculatePowerSchema>

export const InputCalculateSeriesSchema = Type.Object(
  {
    decimals: Type.Number({ minimum: 0, description: 'Round to number of decimal places' }),
    input: Type.Array(Type.Number(), { description: 'Colllection of values to calculate' }),
  },
  { ref: 'inputCalculateSeries', examples: [{ decimals: 2, input: [1, 2, 3, 4, 5] }] },
)

export type InputCalculateSeries = Static<typeof InputCalculateSeriesSchema>

export const InputCaseConversionSchema = Type.Object(
  {
    alphacase: Type.Union([Type.Literal('Upper'), Type.Literal('Lower'), Type.Literal('Title')], {
      description: 'Case of conversion result',
    }),
    input: Type.String({ description: 'String containing the text to convert' }),
  },
  { ref: 'inputCaseConversion', examples: [{ alphacase: 'Upper', input: 'the brown cow' }] },
)

export type InputCaseConversion = Static<typeof InputCaseConversionSchema>

export const InputCollectionConversionSchema = Type.Object(
  {
    input: Type.Array(Type.String(), { description: 'Collection containing strings to convert' }),
    name: Type.String({ description: 'Collection name' }),
  },
  {
    ref: 'inputCollectionConversion',
    examples: [{ input: ['a', 'b', 'c', 'd', 'e'], name: 'Items' }],
  },
)

export type InputCollectionConversion = Static<typeof InputCollectionConversionSchema>

export const InputCollectionConversionXMLSchema = Type.Object(
  {
    child: Type.String({ description: 'Name of child XML node(s)' }),
    input: Type.Array(Type.String(), { description: 'Collection containing strings to convert' }),
    root: Type.String({ description: 'Name of root XML node' }),
  },
  {
    ref: 'inputCollectionConversionXML',
    examples: [{ child: 'Item', input: ['a', 'b', 'c', 'd', 'e'], root: 'Items' }],
  },
)

export type InputCollectionConversionXML = Static<typeof InputCollectionConversionXMLSchema>

export const InputCollectionCountSchema = Type.Object(
  { input: Type.Array(Type.String(), { description: 'Collection of items to count' }) },
  { ref: 'inputCollectionCount', examples: [{ input: ['a', 'd', 'c', 'b', 'e'] }] },
)

export type InputCollectionCount = Static<typeof InputCollectionCountSchema>

export const InputCollectionFilterSchema = Type.Object(
  {
    input: Type.Array(Type.String(), { description: 'Collection of strings to filter' }),
    keywords: Type.String({ description: 'Keywords (separate multiple values with commas)' }),
    match: Type.Optional(
      Type.Union([Type.Literal('Any'), Type.Literal('All'), Type.Literal('None')], {
        description: 'Match type',
        default: 'Any',
      }),
    ),
  },
  {
    ref: 'inputCollectionFilter',
    examples: [
      { input: ['the cow', 'jumped over', 'the moon'], keywords: 'cow,moon', match: 'Any' },
    ],
  },
)

export type InputCollectionFilter = Static<typeof InputCollectionFilterSchema>

export const InputCollectionModifySchema = Type.Object(
  {
    index: Type.Optional(
      Type.String({
        description: 'Index position for operation (leave blank to specify end of collection)',
      }),
    ),
    input: Type.Array(Type.String(), { description: 'Collection of values or objects to modify' }),
    item: Type.Optional(
      Type.String({ description: 'Item (for multiple items, leave blank and use Items)' }),
    ),
    items: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Items (Collection, for a single item leave blank and use Item)',
      }),
    ),
  },
  {
    ref: 'inputCollectionModify',
    examples: [{ index: '0', input: ['a', 'b', 'c'], item: 'd', items: '' }],
  },
)

export type InputCollectionModify = Static<typeof InputCollectionModifySchema>

export const InputCollectionReplaceSchema = Type.Object(
  {
    ignoreCase: Type.Optional(
      Type.Union([Type.Literal(true), Type.Literal(false)], {
        description: 'Ignore case',
        default: true,
      }),
    ),
    input: Type.Array(Type.String(), { description: 'Collection of strings' }),
    match: Type.String({ description: 'Match value' }),
    replacement: Type.String({ description: 'Replacement value' }),
  },
  {
    ref: 'inputCollectionReplace',
    examples: [
      {
        ignoreCase: true,
        input: ['the brown cow', 'jumped over', 'the brown dog'],
        match: 'Brown',
        replacement: 'spotted',
      },
    ],
  },
)

export type InputCollectionReplace = Static<typeof InputCollectionReplaceSchema>

export const InputCollectionSearchSchema = Type.Object(
  {
    ignorecase: Type.Optional(
      Type.Union([Type.Literal(true), Type.Literal(false)], {
        description: 'Ignore case when performing comparison',
      }),
    ),
    input: Type.Array(Type.String(), { description: 'Collection of strings to search' }),
    match: Type.String({ description: 'Text to match' }),
    trim: Type.Optional(
      Type.Union([Type.Literal(true), Type.Literal(false)], {
        description: 'Trim white space from comparison string',
      }),
    ),
  },
  {
    ref: 'inputCollectionSearch',
    examples: [{ ignorecase: true, input: ['the', 'brown', 'cow '], match: 'cow', trim: true }],
  },
)

export type InputCollectionSearch = Static<typeof InputCollectionSearchSchema>

export const InputCollectionSearchNumericSchema = Type.Object(
  {
    input: Type.Array(Type.Number(), { description: 'Collection of strings to search' }),
    match: Type.Number({ description: 'Number to match' }),
    type: Type.Optional(
      Type.Union([Type.Literal('Integer'), Type.Literal('Decimal')], {
        description: 'Type of number - integer or decimal',
        default: 'Integer',
      }),
    ),
  },
  {
    ref: 'inputCollectionSearchNumeric',
    examples: [
      { input: [1.25, 10.5, 20.75, 51.25, 119.6, 301.25], match: '1.25,', type: 'Decimal' },
    ],
  },
)

export type InputCollectionSearchNumeric = Static<typeof InputCollectionSearchNumericSchema>

export const InputCollectionSortSchema = Type.Object(
  {
    input: Type.Array(Type.String(), { description: 'Collection of strings to sort' }),
    order: Type.Optional(
      Type.Union([Type.Literal('Ascending'), Type.Literal('Descending')], {
        description: 'Sort order',
        default: 'Ascending',
      }),
    ),
  },
  {
    ref: 'inputCollectionSort',
    examples: [{ input: ['a', 'd', 'c', 'b', 'e'], order: 'Ascending' }],
  },
)

export type InputCollectionSort = Static<typeof InputCollectionSortSchema>

export const InputCollectionSplitSchema = Type.Object(
  {
    index: Type.Optional(
      Type.String({ description: 'Index location to split (leave empty to use Match value)' }),
    ),
    input: Type.Array(Type.String(), { description: 'Collection of items to split' }),
    match: Type.Optional(
      Type.String({
        description: 'String to match (explicit, case-insensitive, leave empty to use Index)',
      }),
    ),
  },
  {
    ref: 'inputCollectionSplit',
    examples: [{ index: '', input: ['the cow', 'jumped over', 'the moon'], match: 'jumped over' }],
  },
)

export type InputCollectionSplit = Static<typeof InputCollectionSplitSchema>

export const InputConvertAngleSchema = Type.Object(
  {
    input: Type.Number(),
    source: Type.Union([
      Type.Literal('Arcminute'),
      Type.Literal('Arcsecond'),
      Type.Literal('Centiradian'),
      Type.Literal('Deciradian'),
      Type.Literal('Degree'),
      Type.Literal('Gradian'),
      Type.Literal('Microdegree'),
      Type.Literal('Microradian'),
      Type.Literal('Millidegree'),
      Type.Literal('Milliradian'),
      Type.Literal('Nanodegree'),
      Type.Literal('Nanoradian'),
      Type.Literal('Radian'),
      Type.Literal('Revolution'),
    ]),
    target: Type.Union([
      Type.Literal('Arcminute'),
      Type.Literal('Arcsecond'),
      Type.Literal('Centiradian'),
      Type.Literal('Deciradian'),
      Type.Literal('Degree'),
      Type.Literal('Gradian'),
      Type.Literal('Microdegree'),
      Type.Literal('Microradian'),
      Type.Literal('Millidegree'),
      Type.Literal('Milliradian'),
      Type.Literal('Nanodegree'),
      Type.Literal('Nanoradian'),
      Type.Literal('Radian'),
      Type.Literal('Revolution'),
    ]),
  },
  {
    ref: 'inputConvertAngle',
    examples: [{ input: 16.036844, source: 'Arcminute', target: 'Arcsecond' }],
  },
)

export type InputConvertAngle = Static<typeof InputConvertAngleSchema>

export const InputConvertAreaSchema = Type.Object(
  {
    input: Type.Number(),
    source: Type.Union([
      Type.Literal('Acre'),
      Type.Literal('Hectare'),
      Type.Literal('SquareCentimeter'),
      Type.Literal('SquareDecimeter'),
      Type.Literal('SquareFoot'),
      Type.Literal('SquareInch'),
      Type.Literal('SquareKilometer'),
      Type.Literal('SquareMeter'),
      Type.Literal('SquareMicrometer'),
      Type.Literal('SquareMile'),
      Type.Literal('SquareMillimeter'),
      Type.Literal('SquareYard'),
    ]),
    target: Type.Union([
      Type.Literal('Acre'),
      Type.Literal('Hectare'),
      Type.Literal('SquareCentimeter'),
      Type.Literal('SquareDecimeter'),
      Type.Literal('SquareFoot'),
      Type.Literal('SquareInch'),
      Type.Literal('SquareKilometer'),
      Type.Literal('SquareMeter'),
      Type.Literal('SquareMicrometer'),
      Type.Literal('SquareMile'),
      Type.Literal('SquareMillimeter'),
      Type.Literal('SquareYard'),
    ]),
  },
  {
    ref: 'inputConvertArea',
    examples: [{ input: 0.416714, source: 'Acre', target: 'SquareFoot' }],
  },
)

export type InputConvertArea = Static<typeof InputConvertAreaSchema>

export const InputConvertDistanceSchema = Type.Object(
  {
    input: Type.Number(),
    source: Type.Union([
      Type.Literal('Centimeter'),
      Type.Literal('Decimeter'),
      Type.Literal('Fathom'),
      Type.Literal('Foot'),
      Type.Literal('Hectometer'),
      Type.Literal('Inch'),
      Type.Literal('Kilometer'),
      Type.Literal('LightYear'),
      Type.Literal('Meter'),
      Type.Literal('Micrometer'),
      Type.Literal('Mile'),
      Type.Literal('Millimeter'),
      Type.Literal('Nanometer'),
      Type.Literal('NauticalMile'),
      Type.Literal('Yard'),
    ]),
    target: Type.Union([
      Type.Literal('Centimeter'),
      Type.Literal('Decimeter'),
      Type.Literal('Fathom'),
      Type.Literal('Foot'),
      Type.Literal('Hectometer'),
      Type.Literal('Inch'),
      Type.Literal('Kilometer'),
      Type.Literal('LightYear'),
      Type.Literal('Meter'),
      Type.Literal('Micrometer'),
      Type.Literal('Mile'),
      Type.Literal('Millimeter'),
      Type.Literal('Nanometer'),
      Type.Literal('NauticalMile'),
      Type.Literal('Yard'),
    ]),
  },
  { ref: 'inputConvertDistance', examples: [{ input: 0.525505, source: 'Meter', target: 'Foot' }] },
)

export type InputConvertDistance = Static<typeof InputConvertDistanceSchema>

export const InputConvertDurationSchema = Type.Object(
  {
    input: Type.Number(),
    source: Type.Union([
      Type.Literal('Day'),
      Type.Literal('Hour'),
      Type.Literal('Microsecond'),
      Type.Literal('Millisecond'),
      Type.Literal('Minute'),
      Type.Literal('Month'),
      Type.Literal('Nanosecond'),
      Type.Literal('Second'),
      Type.Literal('Week'),
      Type.Literal('Year'),
    ]),
    target: Type.Union([
      Type.Literal('Day'),
      Type.Literal('Hour'),
      Type.Literal('Microsecond'),
      Type.Literal('Millisecond'),
      Type.Literal('Minute'),
      Type.Literal('Month'),
      Type.Literal('Nanosecond'),
      Type.Literal('Second'),
      Type.Literal('Week'),
      Type.Literal('Year'),
    ]),
  },
  { ref: 'inputConvertDuration', examples: [{ input: 0.66375, source: 'Day', target: 'Hour' }] },
)

export type InputConvertDuration = Static<typeof InputConvertDurationSchema>

export const InputConvertEnergySchema = Type.Object(
  {
    input: Type.Number(),
    source: Type.Union([
      Type.Literal('BritishThermalUnit'),
      Type.Literal('Calorie'),
      Type.Literal('ElectronVolt'),
      Type.Literal('FootPound'),
      Type.Literal('GigawattHour'),
      Type.Literal('Joule'),
      Type.Literal('Kilocalorie'),
      Type.Literal('Kilojoule'),
      Type.Literal('KilowattHour'),
      Type.Literal('Megajoule'),
      Type.Literal('MegawattHour'),
      Type.Literal('TerawattHour'),
      Type.Literal('Therm (EU)'),
      Type.Literal('Therm (UK)'),
      Type.Literal('Therm (US)'),
      Type.Literal('WattHour'),
    ]),
    target: Type.Union([
      Type.Literal('BritishThermalUnit'),
      Type.Literal('Calorie'),
      Type.Literal('ElectronVolt'),
      Type.Literal('FootPound'),
      Type.Literal('GigawattHour'),
      Type.Literal('Joule'),
      Type.Literal('Kilocalorie'),
      Type.Literal('Kilojoule'),
      Type.Literal('KilowattHour'),
      Type.Literal('Megajoule'),
      Type.Literal('MegawattHour'),
      Type.Literal('TerawattHour'),
      Type.Literal('Therm (EU)'),
      Type.Literal('Therm (UK)'),
      Type.Literal('Therm (US)'),
      Type.Literal('WattHour'),
    ]),
  },
  {
    ref: 'inputConvertEnergy',
    examples: [{ input: 0.397155, source: 'Calorie', target: 'Joule' }],
  },
)

export type InputConvertEnergy = Static<typeof InputConvertEnergySchema>

export const InputConvertPowerSchema = Type.Object(
  {
    input: Type.Number(),
    source: Type.Union([
      Type.Literal('BritishThermalUnitPerHour'),
      Type.Literal('Decawatt'),
      Type.Literal('Deciwatt'),
      Type.Literal('ElectricalHorsepower'),
      Type.Literal('Femtowatt'),
      Type.Literal('Gigawatt'),
      Type.Literal('HydraulicHorsepower'),
      Type.Literal('Kilowatt'),
      Type.Literal('MechanicalHorsepower'),
      Type.Literal('Megawatt'),
      Type.Literal('Microwatt'),
      Type.Literal('Milliwatt'),
      Type.Literal('Nanowatt'),
      Type.Literal('Petawatt'),
      Type.Literal('Picowatt'),
      Type.Literal('Terawatt'),
      Type.Literal('Watt'),
    ]),
    target: Type.Union([
      Type.Literal('BritishThermalUnitPerHour'),
      Type.Literal('Decawatt'),
      Type.Literal('Deciwatt'),
      Type.Literal('ElectricalHorsepower'),
      Type.Literal('Femtowatt'),
      Type.Literal('Gigawatt'),
      Type.Literal('HydraulicHorsepower'),
      Type.Literal('Kilowatt'),
      Type.Literal('MechanicalHorsepower'),
      Type.Literal('Megawatt'),
      Type.Literal('Microwatt'),
      Type.Literal('Milliwatt'),
      Type.Literal('Nanowatt'),
      Type.Literal('Petawatt'),
      Type.Literal('Picowatt'),
      Type.Literal('Terawatt'),
      Type.Literal('Watt'),
    ]),
  },
  {
    ref: 'inputConvertPower',
    examples: [{ input: 0.866107, source: 'Gigawatt', target: 'Kilowatt' }],
  },
)

export type InputConvertPower = Static<typeof InputConvertPowerSchema>

export const InputConvertSpeedSchema = Type.Object(
  {
    input: Type.Number(),
    source: Type.Union([
      Type.Literal('CentimeterPerHour'),
      Type.Literal('CentimeterPerMinute'),
      Type.Literal('CentimeterPerSecond'),
      Type.Literal('DecimeterPerMinute'),
      Type.Literal('DecimeterPerSecond'),
      Type.Literal('FootPerHour'),
      Type.Literal('FootPerMinute'),
      Type.Literal('FootPerSecond'),
      Type.Literal('InchPerHour'),
      Type.Literal('InchPerMinute'),
      Type.Literal('InchPerSecond'),
      Type.Literal('KilometerPerHour'),
      Type.Literal('KilometerPerMinute'),
      Type.Literal('KilometerPerSecond'),
      Type.Literal('Knot'),
      Type.Literal('MeterPerHour'),
      Type.Literal('MeterPerMinute'),
      Type.Literal('MeterPerSecond'),
      Type.Literal('MicrometerPerMinute'),
      Type.Literal('MicrometerPerSecond'),
      Type.Literal('MilePerHour'),
      Type.Literal('MillimeterPerHour'),
      Type.Literal('MillimeterPerMinute'),
      Type.Literal('MillimeterPerSecond'),
      Type.Literal('NanometerPerMinute'),
      Type.Literal('NanometerPerSecond'),
      Type.Literal('YardPerHour'),
      Type.Literal('YardPerMinute'),
      Type.Literal('YardPerSecond'),
    ]),
    target: Type.Union([
      Type.Literal('CentimeterPerHour'),
      Type.Literal('CentimeterPerMinute'),
      Type.Literal('CentimeterPerSecond'),
      Type.Literal('DecimeterPerMinute'),
      Type.Literal('DecimeterPerSecond'),
      Type.Literal('FootPerHour'),
      Type.Literal('FootPerMinute'),
      Type.Literal('FootPerSecond'),
      Type.Literal('InchPerHour'),
      Type.Literal('InchPerMinute'),
      Type.Literal('InchPerSecond'),
      Type.Literal('KilometerPerHour'),
      Type.Literal('KilometerPerMinute'),
      Type.Literal('KilometerPerSecond'),
      Type.Literal('Knot'),
      Type.Literal('MeterPerHour'),
      Type.Literal('MeterPerMinute'),
      Type.Literal('MeterPerSecond'),
      Type.Literal('MicrometerPerMinute'),
      Type.Literal('MicrometerPerSecond'),
      Type.Literal('MilePerHour'),
      Type.Literal('MillimeterPerHour'),
      Type.Literal('MillimeterPerMinute'),
      Type.Literal('MillimeterPerSecond'),
      Type.Literal('NanometerPerMinute'),
      Type.Literal('NanometerPerSecond'),
      Type.Literal('YardPerHour'),
      Type.Literal('YardPerMinute'),
      Type.Literal('YardPerSecond'),
    ]),
  },
  {
    ref: 'inputConvertSpeed',
    examples: [{ input: 0.278054, source: 'Knot', target: 'MilePerHour' }],
  },
)

export type InputConvertSpeed = Static<typeof InputConvertSpeedSchema>

export const InputConvertTemperatureSchema = Type.Object(
  {
    input: Type.Number(),
    source: Type.Union([
      Type.Literal('Celsius'),
      Type.Literal('Fahrenheit'),
      Type.Literal('Newton'),
      Type.Literal('Kelvin'),
    ]),
    target: Type.Union([
      Type.Literal('Celsius'),
      Type.Literal('Fahrenheit'),
      Type.Literal('Newton'),
      Type.Literal('Kelvin'),
    ]),
  },
  {
    ref: 'inputConvertTemperature',
    examples: [{ input: 10, source: 'Celsius', target: 'Fahrenheit' }],
  },
)

export type InputConvertTemperature = Static<typeof InputConvertTemperatureSchema>

export const InputConvertVolumeSchema = Type.Object(
  {
    input: Type.Number(),
    source: Type.Union([
      Type.Literal('Centiliter'),
      Type.Literal('CubicCentimeter'),
      Type.Literal('CubicDecimeter'),
      Type.Literal('CubicFoot'),
      Type.Literal('CubicHectometer'),
      Type.Literal('CubicInch'),
      Type.Literal('CubicKilometer'),
      Type.Literal('CubicMeter'),
      Type.Literal('CubicMillimeter'),
      Type.Literal('CubicYard'),
      Type.Literal('Deciliter'),
      Type.Literal('ImperialBeerBarrel'),
      Type.Literal('ImperialGallon'),
      Type.Literal('ImperialOunce'),
      Type.Literal('ImperialPint'),
      Type.Literal('Kiloliter'),
      Type.Literal('Liter'),
      Type.Literal('Microliter'),
      Type.Literal('Milliliter'),
      Type.Literal('Gallon'),
      Type.Literal('Cup'),
      Type.Literal('Ounce'),
      Type.Literal('Pint'),
      Type.Literal('Quart'),
      Type.Literal('Tablespoon'),
      Type.Literal('Teaspoon'),
    ]),
    target: Type.Union([
      Type.Literal('Centiliter'),
      Type.Literal('CubicCentimeter'),
      Type.Literal('CubicDecimeter'),
      Type.Literal('CubicFoot'),
      Type.Literal('CubicHectometer'),
      Type.Literal('CubicInch'),
      Type.Literal('CubicKilometer'),
      Type.Literal('CubicMeter'),
      Type.Literal('CubicMillimeter'),
      Type.Literal('CubicYard'),
      Type.Literal('Deciliter'),
      Type.Literal('ImperialBeerBarrel'),
      Type.Literal('ImperialGallon'),
      Type.Literal('ImperialOunce'),
      Type.Literal('ImperialPint'),
      Type.Literal('Kiloliter'),
      Type.Literal('Liter'),
      Type.Literal('Microliter'),
      Type.Literal('Milliliter'),
      Type.Literal('Gallon'),
      Type.Literal('Cup'),
      Type.Literal('Ounce'),
      Type.Literal('Pint'),
      Type.Literal('Quart'),
      Type.Literal('Tablespoon'),
      Type.Literal('Teaspoon'),
    ]),
  },
  {
    ref: 'inputConvertVolume',
    examples: [{ input: 1.5, source: 'CubicFoot', target: 'CubicMeter' }],
  },
)

export type InputConvertVolume = Static<typeof InputConvertVolumeSchema>

export const InputConvertWeightSchema = Type.Object(
  {
    input: Type.Number(),
    source: Type.Union([
      Type.Literal('Centigram'),
      Type.Literal('Decagram'),
      Type.Literal('Decigram'),
      Type.Literal('Grain'),
      Type.Literal('Gram'),
      Type.Literal('Hectogram'),
      Type.Literal('Kilogram'),
      Type.Literal('Microgram'),
      Type.Literal('Milligram'),
      Type.Literal('Nanogram'),
      Type.Literal('Ounce'),
      Type.Literal('Pound'),
      Type.Literal('Stone'),
      Type.Literal('Solar Mass'),
      Type.Literal('Earth Mass'),
      Type.Literal('Slug'),
      Type.Literal('Short Ton'),
      Type.Literal('Long Ton'),
      Type.Literal('Ton'),
      Type.Literal('Megaton'),
      Type.Literal('Short Hundredweight'),
      Type.Literal('Long Hundredweight'),
    ]),
    target: Type.Union([
      Type.Literal('Centigram'),
      Type.Literal('Decagram'),
      Type.Literal('Decigram'),
      Type.Literal('Grain'),
      Type.Literal('Gram'),
      Type.Literal('Hectogram'),
      Type.Literal('Kilogram'),
      Type.Literal('Microgram'),
      Type.Literal('Milligram'),
      Type.Literal('Nanogram'),
      Type.Literal('Ounce'),
      Type.Literal('Pound'),
      Type.Literal('Stone'),
      Type.Literal('Ton'),
    ]),
  },
  { ref: 'inputConvertWeight', examples: [{ input: 5.7, source: 'Gram', target: 'Ounce' }] },
)

export type InputConvertWeight = Static<typeof InputConvertWeightSchema>

export const InputCsvConversionJSONSchema = Type.Object(
  {
    header: Type.Optional(Type.Boolean({ description: 'Include header row', default: true })),
    input: Type.String({ description: 'CSV string' }),
  },
  {
    ref: 'inputCsvConversionJSON',
    examples: [
      {
        header: true,
        input: 'Property1,Property2,Property3\r\nvalue,value,value\r\nvalue,value,value',
      },
    ],
  },
)

export type InputCsvConversionJSON = Static<typeof InputCsvConversionJSONSchema>

export const InputCurrencyConversionSchema = Type.Object(
  {
    input: Type.Number({ description: 'Amount to convert' }),
    source: Type.Optional(
      Type.Union(
        [
          Type.Literal('USD'),
          Type.Literal('AUD'),
          Type.Literal('BGN'),
          Type.Literal('BRL'),
          Type.Literal('CAD'),
          Type.Literal('CHF'),
          Type.Literal('CNY'),
          Type.Literal('CZK'),
          Type.Literal('DKK'),
          Type.Literal('EUR'),
          Type.Literal('GBP'),
          Type.Literal('HKD'),
          Type.Literal('HRK'),
          Type.Literal('HUF'),
          Type.Literal('IDR'),
          Type.Literal('ILS'),
          Type.Literal('INR'),
          Type.Literal('ISK'),
          Type.Literal('JPY'),
          Type.Literal('KRW'),
          Type.Literal('MXN'),
          Type.Literal('MYR'),
          Type.Literal('NOK'),
          Type.Literal('NZD'),
          Type.Literal('PHP'),
          Type.Literal('PLN'),
          Type.Literal('RON'),
          Type.Literal('RUB'),
          Type.Literal('SGD'),
          Type.Literal('SEK'),
          Type.Literal('THB'),
          Type.Literal('TRY'),
          Type.Literal('ZAR'),
        ],
        { default: 'USD' },
      ),
    ),
    target: Type.Union([
      Type.Literal('USD'),
      Type.Literal('AUD'),
      Type.Literal('BGN'),
      Type.Literal('BRL'),
      Type.Literal('CAD'),
      Type.Literal('CHF'),
      Type.Literal('CNY'),
      Type.Literal('CZK'),
      Type.Literal('DKK'),
      Type.Literal('EUR'),
      Type.Literal('GBP'),
      Type.Literal('HKD'),
      Type.Literal('HRK'),
      Type.Literal('HUF'),
      Type.Literal('IDR'),
      Type.Literal('ILS'),
      Type.Literal('INR'),
      Type.Literal('ISK'),
      Type.Literal('JPY'),
      Type.Literal('KRW'),
      Type.Literal('MXN'),
      Type.Literal('MYR'),
      Type.Literal('NOK'),
      Type.Literal('NZD'),
      Type.Literal('PHP'),
      Type.Literal('PLN'),
      Type.Literal('RON'),
      Type.Literal('RUB'),
      Type.Literal('SGD'),
      Type.Literal('SEK'),
      Type.Literal('THB'),
      Type.Literal('TRY'),
      Type.Literal('ZAR'),
    ]),
  },
  { ref: 'inputCurrencyConversion', examples: [{ input: 100.25, source: 'USD', target: 'CAD' }] },
)

export type InputCurrencyConversion = Static<typeof InputCurrencyConversionSchema>

export const InputCurrencyFormatSchema = Type.Object(
  {
    input: Type.Number({ description: 'Amount to format' }),
    target: Type.Union([
      Type.Literal('USD'),
      Type.Literal('AUD'),
      Type.Literal('BGN'),
      Type.Literal('BRL'),
      Type.Literal('CAD'),
      Type.Literal('CHF'),
      Type.Literal('CNY'),
      Type.Literal('CZK'),
      Type.Literal('DKK'),
      Type.Literal('EUR'),
      Type.Literal('GBP'),
      Type.Literal('HKD'),
      Type.Literal('HRK'),
      Type.Literal('HUF'),
      Type.Literal('IDR'),
      Type.Literal('ILS'),
      Type.Literal('INR'),
      Type.Literal('ISK'),
      Type.Literal('JPY'),
      Type.Literal('KRW'),
      Type.Literal('MXN'),
      Type.Literal('MYR'),
      Type.Literal('NOK'),
      Type.Literal('NZD'),
      Type.Literal('PHP'),
      Type.Literal('PLN'),
      Type.Literal('RON'),
      Type.Literal('RUB'),
      Type.Literal('SGD'),
      Type.Literal('SEK'),
      Type.Literal('THB'),
      Type.Literal('TRY'),
      Type.Literal('ZAR'),
    ]),
  },
  { ref: 'inputCurrencyFormat', examples: [{ input: 10980.79, target: 'GBP' }] },
)

export type InputCurrencyFormat = Static<typeof InputCurrencyFormatSchema>

export const InputDataQuerySchema = Type.Object(
  {
    input: Type.String({ description: 'XML or JSON string' }),
    query: Type.String({ description: 'XPath or JSONPath query' }),
  },
  {
    ref: 'inputDataQuery',
    examples: [
      {
        input:
          '{"properties": [{"name":"ID","value":"1234"},{"name":"Title","value":"Some Title"}]}',
        query: '$.properties[?(@.name == "ID")].value',
      },
    ],
  },
)

export type InputDataQuery = Static<typeof InputDataQuerySchema>

export const InputDateTimeConversionSchema = Type.Object(
  {
    format: Type.Optional(
      Type.String({ description: "Display format (defaults to 'yyyy-MM-dd HH:mm:ss')" }),
    ),
    input: Type.String({ description: 'Source date and time' }),
    source: Type.Optional(
      Type.Union(
        [
          Type.Literal(
            'GMT Standard Time - (GMT) Greenwich Mean Time : Dublin, Edinburgh, Lisbon, London',
          ),
          Type.Literal('Greenwich Standard Time - (GMT) Monrovia, Reykjavik'),
          Type.Literal(
            'W. Europe Standard Time - (GMT+01:00) Amsterdam, Berlin, Bern, Rome, Stockholm, Vienna',
          ),
          Type.Literal(
            'Central Europe Standard Time - (GMT+01:00) Belgrade, Bratislava, Budapest, Ljubljana, Prague',
          ),
          Type.Literal(
            'Central European Standard Time - (GMT+01:00) Sarajevo, Skopje, Warsaw, Zagreb',
          ),
          Type.Literal('W. Central Africa Standard Time - (GMT+01:00) West Central Africa'),
          Type.Literal('GTB Standard Time - (GMT+02:00) Athens, Bucharest, Istanbul'),
          Type.Literal('Middle East Standard Time - (GMT+02:00) Beirut'),
          Type.Literal('Egypt Standard Time - (GMT+02:00) Cairo'),
          Type.Literal('South Africa Standard Time - (GMT+02:00) Harare, Pretoria'),
          Type.Literal(
            'FLE Standard Time - (GMT+02:00) Helsinki, Kyiv, Riga, Sofia, Tallinn, Vilnius',
          ),
          Type.Literal('Israel Standard Time - (GMT+02:00) Jerusalem'),
          Type.Literal('E. Europe Standard Time - (GMT+02:00) Minsk'),
          Type.Literal('Namibia Standard Time - (GMT+02:00) Windhoek'),
          Type.Literal('Arabic Standard Time - (GMT+03:00) Baghdad'),
          Type.Literal('Arab Standard Time - (GMT+03:00) Kuwait, Riyadh'),
          Type.Literal('Russian Standard Time - (GMT+03:00) Moscow, St. Petersburg, Volgograd'),
          Type.Literal('E. Africa Standard Time - (GMT+03:00) Nairobi'),
          Type.Literal('Georgian Standard Time - (GMT+03:00) Tbilisi'),
          Type.Literal('Iran Standard Time - (GMT+03:30) Tehran'),
          Type.Literal('Arabian Standard Time - (GMT+04:00) Abu Dhabi, Muscat'),
          Type.Literal('Azerbaijan Standard Time - (GMT+04:00) Baku'),
          Type.Literal('Mauritius Standard Time - (GMT+04:00) Port Louis'),
          Type.Literal('Caucasus Standard Time - (GMT+04:00) Yerevan'),
          Type.Literal('Afghanistan Standard Time - (GMT+04:30) Kabul'),
          Type.Literal('Ekaterinburg Standard Time - (GMT+05:00) Ekaterinburg'),
          Type.Literal('Pakistan Standard Time - (GMT+05:00) Islamabad, Karachi'),
          Type.Literal('West Asia Standard Time - (GMT+05:00) Tashkent'),
          Type.Literal('India Standard Time - (GMT+05:30) Chennai, Kolkata, Mumbai, New Delhi'),
          Type.Literal('Sri Lanka Standard Time - (GMT+05:30) Sri Jayawardenepura'),
          Type.Literal('Nepal Standard Time - (GMT+05:45) Kathmandu'),
          Type.Literal('N. Central Asia Standard Time - (GMT+06:00) Almaty, Novosibirsk'),
          Type.Literal('Central Asia Standard Time - (GMT+06:00) Astana, Dhaka'),
          Type.Literal('Myanmar Standard Time - (GMT+06:30) Yangon (Rangoon)'),
          Type.Literal('SE Asia Standard Time - (GMT+07:00) Bangkok, Hanoi, Jakarta'),
          Type.Literal('North Asia Standard Time - (GMT+07:00) Krasnoyarsk'),
          Type.Literal('China Standard Time - (GMT+08:00) Beijing, Chongqing, Hong Kong, Urumqi'),
          Type.Literal('North Asia East Standard Time - (GMT+08:00) Irkutsk, Ulaan Bataar'),
          Type.Literal('Singapore Standard Time - (GMT+08:00) Kuala Lumpur, Singapore'),
          Type.Literal('W. Australia Standard Time - (GMT+08:00) Perth'),
          Type.Literal('Taipei Standard Time - (GMT+08:00) Taipei'),
          Type.Literal('Tokyo Standard Time - (GMT+09:00) Osaka, Sapporo, Tokyo'),
          Type.Literal('Korea Standard Time - (GMT+09:00) Seoul'),
          Type.Literal('Yakutsk Standard Time - (GMT+09:00) Yakutsk'),
          Type.Literal('Cen. Australia Standard Time - (GMT+09:30) Adelaide'),
          Type.Literal('AUS Central Standard Time - (GMT+09:30) Darwin'),
          Type.Literal('E. Australia Standard Time - (GMT+10:00) Brisbane'),
          Type.Literal('AUS Eastern Standard Time - (GMT+10:00) Canberra, Melbourne, Sydney'),
          Type.Literal('West Pacific Standard Time - (GMT+10:00) Guam, Port Moresby'),
          Type.Literal('Tasmania Standard Time - (GMT+10:00) Hobart'),
          Type.Literal('Vladivostok Standard Time - (GMT+10:00) Vladivostok'),
          Type.Literal(
            'Central Pacific Standard Time - (GMT+11:00) Magadan, Solomon Is., New Caledonia',
          ),
          Type.Literal('New Zealand Standard Time - (GMT+12:00) Auckland, Wellington'),
          Type.Literal('Fiji Standard Time - (GMT+12:00) Fiji, Kamchatka, Marshall Is.'),
          Type.Literal("Tonga Standard Time - (GMT+13:00) Nuku'alofa"),
          Type.Literal('Azores Standard Time - (GMT-01:00) Azores'),
          Type.Literal('Cape Verde Standard Time - (GMT-01:00) Cape Verde Is.'),
          Type.Literal('Mid-Atlantic Standard Time - (GMT-02:00) Mid-Atlantic'),
          Type.Literal('E. South America Standard Time - (GMT-03:00) Brasilia'),
          Type.Literal('Argentina Standard Time - (GMT-03:00) Buenos Aires'),
          Type.Literal('SA Eastern Standard Time - (GMT-03:00) Georgetown'),
          Type.Literal('Greenland Standard Time - (GMT-03:00) Greenland'),
          Type.Literal('Montevideo Standard Time - (GMT-03:00) Montevideo'),
          Type.Literal('Newfoundland Standard Time - (GMT-03:30) Newfoundland'),
          Type.Literal('Atlantic Standard Time - (GMT-04:00) Atlantic Time (Canada)'),
          Type.Literal('SA Western Standard Time - (GMT-04:00) La Paz'),
          Type.Literal('Central Brazilian Standard Time - (GMT-04:00) Manaus'),
          Type.Literal('Pacific SA Standard Time - (GMT-04:00) Santiago'),
          Type.Literal('Venezuela Standard Time - (GMT-04:30) Caracas'),
          Type.Literal('SA Pacific Standard Time - (GMT-05:00) Bogota, Lima, Quito, Rio Branco'),
          Type.Literal('Eastern Standard Time - (GMT-05:00) Eastern Time (US & Canada)'),
          Type.Literal('US Eastern Standard Time - (GMT-05:00) Indiana (East)'),
          Type.Literal('Central America Standard Time - (GMT-06:00) Central America'),
          Type.Literal('Central Standard Time - (GMT-06:00) Central Time (US & Canada)'),
          Type.Literal(
            'Central Standard Time (Mexico) - (GMT-06:00) Guadalajara, Mexico City, Monterrey',
          ),
          Type.Literal('Canada Central Standard Time - (GMT-06:00) Saskatchewan'),
          Type.Literal('US Mountain Standard Time - (GMT-07:00) Arizona'),
          Type.Literal('Mountain Standard Time (Mexico) - (GMT-07:00) Chihuahua, La Paz, Mazatlan'),
          Type.Literal('Mountain Standard Time - (GMT-07:00) Mountain Time (US & Canada)'),
          Type.Literal('Pacific Standard Time - (GMT-08:00) Pacific Time (US & Canada)'),
          Type.Literal('Pacific Standard Time (Mexico) - (GMT-08:00) Tijuana, Baja California'),
          Type.Literal('Alaskan Standard Time - (GMT-09:00) Alaska'),
          Type.Literal('Hawaiian Standard Time - (GMT-10:00) Hawaii'),
          Type.Literal('Samoa Standard Time - (GMT-11:00) Midway Island, Samoa'),
          Type.Literal('Dateline Standard Time - (GMT-12:00) International Date Line West'),
        ],
        {
          default:
            'GMT Standard Time - (GMT) Greenwich Mean Time : Dublin, Edinburgh, Lisbon, London',
        },
      ),
    ),
    target: Type.Optional(
      Type.Union(
        [
          Type.Literal(
            'GMT Standard Time - (GMT) Greenwich Mean Time : Dublin, Edinburgh, Lisbon, London',
          ),
          Type.Literal('Greenwich Standard Time - (GMT) Monrovia, Reykjavik'),
          Type.Literal(
            'W. Europe Standard Time - (GMT+01:00) Amsterdam, Berlin, Bern, Rome, Stockholm, Vienna',
          ),
          Type.Literal(
            'Central Europe Standard Time - (GMT+01:00) Belgrade, Bratislava, Budapest, Ljubljana, Prague',
          ),
          Type.Literal(
            'Central European Standard Time - (GMT+01:00) Sarajevo, Skopje, Warsaw, Zagreb',
          ),
          Type.Literal('W. Central Africa Standard Time - (GMT+01:00) West Central Africa'),
          Type.Literal('GTB Standard Time - (GMT+02:00) Athens, Bucharest, Istanbul'),
          Type.Literal('Middle East Standard Time - (GMT+02:00) Beirut'),
          Type.Literal('Egypt Standard Time - (GMT+02:00) Cairo'),
          Type.Literal('South Africa Standard Time - (GMT+02:00) Harare, Pretoria'),
          Type.Literal(
            'FLE Standard Time - (GMT+02:00) Helsinki, Kyiv, Riga, Sofia, Tallinn, Vilnius',
          ),
          Type.Literal('Israel Standard Time - (GMT+02:00) Jerusalem'),
          Type.Literal('E. Europe Standard Time - (GMT+02:00) Minsk'),
          Type.Literal('Namibia Standard Time - (GMT+02:00) Windhoek'),
          Type.Literal('Arabic Standard Time - (GMT+03:00) Baghdad'),
          Type.Literal('Arab Standard Time - (GMT+03:00) Kuwait, Riyadh'),
          Type.Literal('Russian Standard Time - (GMT+03:00) Moscow, St. Petersburg, Volgograd'),
          Type.Literal('E. Africa Standard Time - (GMT+03:00) Nairobi'),
          Type.Literal('Georgian Standard Time - (GMT+03:00) Tbilisi'),
          Type.Literal('Iran Standard Time - (GMT+03:30) Tehran'),
          Type.Literal('Arabian Standard Time - (GMT+04:00) Abu Dhabi, Muscat'),
          Type.Literal('Azerbaijan Standard Time - (GMT+04:00) Baku'),
          Type.Literal('Mauritius Standard Time - (GMT+04:00) Port Louis'),
          Type.Literal('Caucasus Standard Time - (GMT+04:00) Yerevan'),
          Type.Literal('Afghanistan Standard Time - (GMT+04:30) Kabul'),
          Type.Literal('Ekaterinburg Standard Time - (GMT+05:00) Ekaterinburg'),
          Type.Literal('Pakistan Standard Time - (GMT+05:00) Islamabad, Karachi'),
          Type.Literal('West Asia Standard Time - (GMT+05:00) Tashkent'),
          Type.Literal('India Standard Time - (GMT+05:30) Chennai, Kolkata, Mumbai, New Delhi'),
          Type.Literal('Sri Lanka Standard Time - (GMT+05:30) Sri Jayawardenepura'),
          Type.Literal('Nepal Standard Time - (GMT+05:45) Kathmandu'),
          Type.Literal('N. Central Asia Standard Time - (GMT+06:00) Almaty, Novosibirsk'),
          Type.Literal('Central Asia Standard Time - (GMT+06:00) Astana, Dhaka'),
          Type.Literal('Myanmar Standard Time - (GMT+06:30) Yangon (Rangoon)'),
          Type.Literal('SE Asia Standard Time - (GMT+07:00) Bangkok, Hanoi, Jakarta'),
          Type.Literal('North Asia Standard Time - (GMT+07:00) Krasnoyarsk'),
          Type.Literal('China Standard Time - (GMT+08:00) Beijing, Chongqing, Hong Kong, Urumqi'),
          Type.Literal('North Asia East Standard Time - (GMT+08:00) Irkutsk, Ulaan Bataar'),
          Type.Literal('Singapore Standard Time - (GMT+08:00) Kuala Lumpur, Singapore'),
          Type.Literal('W. Australia Standard Time - (GMT+08:00) Perth'),
          Type.Literal('Taipei Standard Time - (GMT+08:00) Taipei'),
          Type.Literal('Tokyo Standard Time - (GMT+09:00) Osaka, Sapporo, Tokyo'),
          Type.Literal('Korea Standard Time - (GMT+09:00) Seoul'),
          Type.Literal('Yakutsk Standard Time - (GMT+09:00) Yakutsk'),
          Type.Literal('Cen. Australia Standard Time - (GMT+09:30) Adelaide'),
          Type.Literal('AUS Central Standard Time - (GMT+09:30) Darwin'),
          Type.Literal('E. Australia Standard Time - (GMT+10:00) Brisbane'),
          Type.Literal('AUS Eastern Standard Time - (GMT+10:00) Canberra, Melbourne, Sydney'),
          Type.Literal('West Pacific Standard Time - (GMT+10:00) Guam, Port Moresby'),
          Type.Literal('Tasmania Standard Time - (GMT+10:00) Hobart'),
          Type.Literal('Vladivostok Standard Time - (GMT+10:00) Vladivostok'),
          Type.Literal(
            'Central Pacific Standard Time - (GMT+11:00) Magadan, Solomon Is., New Caledonia',
          ),
          Type.Literal('New Zealand Standard Time - (GMT+12:00) Auckland, Wellington'),
          Type.Literal('Fiji Standard Time - (GMT+12:00) Fiji, Kamchatka, Marshall Is.'),
          Type.Literal("Tonga Standard Time - (GMT+13:00) Nuku'alofa"),
          Type.Literal('Azores Standard Time - (GMT-01:00) Azores'),
          Type.Literal('Cape Verde Standard Time - (GMT-01:00) Cape Verde Is.'),
          Type.Literal('Mid-Atlantic Standard Time - (GMT-02:00) Mid-Atlantic'),
          Type.Literal('E. South America Standard Time - (GMT-03:00) Brasilia'),
          Type.Literal('Argentina Standard Time - (GMT-03:00) Buenos Aires'),
          Type.Literal('SA Eastern Standard Time - (GMT-03:00) Georgetown'),
          Type.Literal('Greenland Standard Time - (GMT-03:00) Greenland'),
          Type.Literal('Montevideo Standard Time - (GMT-03:00) Montevideo'),
          Type.Literal('Newfoundland Standard Time - (GMT-03:30) Newfoundland'),
          Type.Literal('Atlantic Standard Time - (GMT-04:00) Atlantic Time (Canada)'),
          Type.Literal('SA Western Standard Time - (GMT-04:00) La Paz'),
          Type.Literal('Central Brazilian Standard Time - (GMT-04:00) Manaus'),
          Type.Literal('Pacific SA Standard Time - (GMT-04:00) Santiago'),
          Type.Literal('Venezuela Standard Time - (GMT-04:30) Caracas'),
          Type.Literal('SA Pacific Standard Time - (GMT-05:00) Bogota, Lima, Quito, Rio Branco'),
          Type.Literal('Eastern Standard Time - (GMT-05:00) Eastern Time (US & Canada)'),
          Type.Literal('US Eastern Standard Time - (GMT-05:00) Indiana (East)'),
          Type.Literal('Central America Standard Time - (GMT-06:00) Central America'),
          Type.Literal('Central Standard Time - (GMT-06:00) Central Time (US & Canada)'),
          Type.Literal(
            'Central Standard Time (Mexico) - (GMT-06:00) Guadalajara, Mexico City, Monterrey',
          ),
          Type.Literal('Canada Central Standard Time - (GMT-06:00) Saskatchewan'),
          Type.Literal('US Mountain Standard Time - (GMT-07:00) Arizona'),
          Type.Literal('Mountain Standard Time (Mexico) - (GMT-07:00) Chihuahua, La Paz, Mazatlan'),
          Type.Literal('Mountain Standard Time - (GMT-07:00) Mountain Time (US & Canada)'),
          Type.Literal('Pacific Standard Time - (GMT-08:00) Pacific Time (US & Canada)'),
          Type.Literal('Pacific Standard Time (Mexico) - (GMT-08:00) Tijuana, Baja California'),
          Type.Literal('Alaskan Standard Time - (GMT-09:00) Alaska'),
          Type.Literal('Hawaiian Standard Time - (GMT-10:00) Hawaii'),
          Type.Literal('Samoa Standard Time - (GMT-11:00) Midway Island, Samoa'),
          Type.Literal('Dateline Standard Time - (GMT-12:00) International Date Line West'),
        ],
        {
          default:
            'GMT Standard Time - (GMT) Greenwich Mean Time : Dublin, Edinburgh, Lisbon, London',
        },
      ),
    ),
  },
  {
    ref: 'inputDateTimeConversion',
    examples: [
      {
        format: 'yyyy-MM-dd HH:mm:ss',
        input: '03/10/2010 09:00:00',
        source: 'GMT Standard Time - (GMT) Greenwich Mean Time : Dublin, Edinburgh, Lisbon, London',
        target: 'Central Standard Time - (GMT-06:00) Central Time (US & Canada)',
      },
    ],
  },
)

export type InputDateTimeConversion = Static<typeof InputDateTimeConversionSchema>

export const InputDateTimeDifferenceSchema = Type.Object(
  {
    dateTime1: Type.String({ description: 'First date/time value' }),
    dateTime2: Type.String({ description: 'Second date/time value' }),
  },
  {
    ref: 'inputDateTimeDifference',
    examples: [{ dateTime1: '1/1/2010 12:37:19', dateTime2: '3/15/2011 14:27:49' }],
  },
)

export type InputDateTimeDifference = Static<typeof InputDateTimeDifferenceSchema>

export const InputDateTimeFormatSchema = Type.Object(
  {
    culture: Type.Optional(
      Type.Union(
        [
          Type.Literal('en-US'),
          Type.Literal('af-ZA'),
          Type.Literal('ar-AE'),
          Type.Literal('ar-BH'),
          Type.Literal('ar-DZ'),
          Type.Literal('ar-EG'),
          Type.Literal('ar-IQ'),
          Type.Literal('ar-JO'),
          Type.Literal('ar-KW'),
          Type.Literal('ar-LB'),
          Type.Literal('ar-LY'),
          Type.Literal('ar-MA'),
          Type.Literal('ar-OM'),
          Type.Literal('ar-QA'),
          Type.Literal('ar-SA'),
          Type.Literal('ar-SY'),
          Type.Literal('ar-TN'),
          Type.Literal('ar-YE'),
          Type.Literal('az-AZ'),
          Type.Literal('be-BY'),
          Type.Literal('bg-BG'),
          Type.Literal('bs-BA'),
          Type.Literal('ca-ES'),
          Type.Literal('cs-CZ'),
          Type.Literal('cy-GB'),
          Type.Literal('da-DK'),
          Type.Literal('de-AT'),
          Type.Literal('de-CH'),
          Type.Literal('de-DE'),
          Type.Literal('de-LI'),
          Type.Literal('de-LU'),
          Type.Literal('el-GR'),
          Type.Literal('en-AU'),
          Type.Literal('en-BZ'),
          Type.Literal('en-CA'),
          Type.Literal('en-CB'),
          Type.Literal('en-GB'),
          Type.Literal('en-IE'),
          Type.Literal('en-JM'),
          Type.Literal('en-NZ'),
          Type.Literal('en-PH'),
          Type.Literal('en-TT'),
          Type.Literal('en-ZA'),
          Type.Literal('en-ZW'),
          Type.Literal('es-AR'),
          Type.Literal('es-BO'),
          Type.Literal('es-CL'),
          Type.Literal('es-CO'),
          Type.Literal('es-CR'),
          Type.Literal('es-DO'),
          Type.Literal('es-EC'),
          Type.Literal('es-ES'),
          Type.Literal('es-GT'),
          Type.Literal('es-HN'),
          Type.Literal('es-MX'),
          Type.Literal('es-NI'),
          Type.Literal('es-PA'),
          Type.Literal('es-PE'),
          Type.Literal('es-PR'),
          Type.Literal('es-PY'),
          Type.Literal('es-SV'),
          Type.Literal('es-UY'),
          Type.Literal('es-VE'),
          Type.Literal('et-EE'),
          Type.Literal('eu-ES'),
          Type.Literal('fa-IR'),
          Type.Literal('fi-FI'),
          Type.Literal('fo-FO'),
          Type.Literal('fr-BE'),
          Type.Literal('fr-CA'),
          Type.Literal('fr-CH'),
          Type.Literal('fr-FR'),
          Type.Literal('fr-LU'),
          Type.Literal('fr-MC'),
          Type.Literal('gl-ES'),
          Type.Literal('gu-IN'),
          Type.Literal('he-IL'),
          Type.Literal('hi-IN'),
          Type.Literal('hr-BA'),
          Type.Literal('hr-HR'),
          Type.Literal('hu-HU'),
          Type.Literal('hy-AM'),
          Type.Literal('id-ID'),
          Type.Literal('is-IS'),
          Type.Literal('it-CH'),
          Type.Literal('it-IT'),
          Type.Literal('ja-JP'),
          Type.Literal('ka-GE'),
          Type.Literal('kk-KZ'),
          Type.Literal('kn-IN'),
          Type.Literal('ko-KR'),
          Type.Literal('ky-KG'),
          Type.Literal('lt-LT'),
          Type.Literal('lv-LV'),
          Type.Literal('mi-NZ'),
          Type.Literal('mn-MN'),
          Type.Literal('mr-IN'),
          Type.Literal('ms-BN'),
          Type.Literal('ms-MY'),
          Type.Literal('mt-MT'),
          Type.Literal('nl-BE'),
          Type.Literal('nl-NL'),
          Type.Literal('nn-NO'),
          Type.Literal('ns-ZA'),
          Type.Literal('pa-IN'),
          Type.Literal('pl-PL'),
          Type.Literal('ps-AR'),
          Type.Literal('pt-BR'),
          Type.Literal('pt-PT'),
          Type.Literal('ro-RO'),
          Type.Literal('ru-RU'),
          Type.Literal('sa-IN'),
          Type.Literal('sk-SK'),
          Type.Literal('sl-SI'),
          Type.Literal('sq-AL'),
          Type.Literal('sr-BA'),
          Type.Literal('sr-SP'),
          Type.Literal('sv-FI'),
          Type.Literal('sv-SE'),
          Type.Literal('sw-KE'),
          Type.Literal('ta-IN'),
          Type.Literal('te-IN'),
          Type.Literal('th-TH'),
          Type.Literal('tl-PH'),
          Type.Literal('tn-ZA'),
          Type.Literal('tr-TR'),
          Type.Literal('uk-UA'),
          Type.Literal('ur-PK'),
          Type.Literal('uz-UZ'),
          Type.Literal('vi-VN'),
          Type.Literal('zh-CN'),
          Type.Literal('zh-HK'),
          Type.Literal('zh-MO'),
          Type.Literal('zh-SG'),
          Type.Literal('zh-TW'),
          Type.Literal('zu-ZA'),
        ],
        { description: 'Language culture', default: 'en-US' },
      ),
    ),
    format: Type.String({ description: 'Output format' }),
    input: Type.String({ description: 'Source date and time' }),
  },
  {
    ref: 'inputDateTimeFormat',
    examples: [{ culture: 'en-GB', format: 'ddd', input: '03/10/2010 00:00:00' }],
  },
)

export type InputDateTimeFormat = Static<typeof InputDateTimeFormatSchema>

export const InputDateTimeInfoSchema = Type.Object(
  {
    culture: Type.Optional(
      Type.Union(
        [
          Type.Literal('en-US'),
          Type.Literal('af-ZA'),
          Type.Literal('ar-AE'),
          Type.Literal('ar-BH'),
          Type.Literal('ar-DZ'),
          Type.Literal('ar-EG'),
          Type.Literal('ar-IQ'),
          Type.Literal('ar-JO'),
          Type.Literal('ar-KW'),
          Type.Literal('ar-LB'),
          Type.Literal('ar-LY'),
          Type.Literal('ar-MA'),
          Type.Literal('ar-OM'),
          Type.Literal('ar-QA'),
          Type.Literal('ar-SA'),
          Type.Literal('ar-SY'),
          Type.Literal('ar-TN'),
          Type.Literal('ar-YE'),
          Type.Literal('az-AZ'),
          Type.Literal('be-BY'),
          Type.Literal('bg-BG'),
          Type.Literal('bs-BA'),
          Type.Literal('ca-ES'),
          Type.Literal('cs-CZ'),
          Type.Literal('cy-GB'),
          Type.Literal('da-DK'),
          Type.Literal('de-AT'),
          Type.Literal('de-CH'),
          Type.Literal('de-DE'),
          Type.Literal('de-LI'),
          Type.Literal('de-LU'),
          Type.Literal('el-GR'),
          Type.Literal('en-AU'),
          Type.Literal('en-BZ'),
          Type.Literal('en-CA'),
          Type.Literal('en-CB'),
          Type.Literal('en-GB'),
          Type.Literal('en-IE'),
          Type.Literal('en-JM'),
          Type.Literal('en-NZ'),
          Type.Literal('en-PH'),
          Type.Literal('en-TT'),
          Type.Literal('en-ZA'),
          Type.Literal('en-ZW'),
          Type.Literal('es-AR'),
          Type.Literal('es-BO'),
          Type.Literal('es-CL'),
          Type.Literal('es-CO'),
          Type.Literal('es-CR'),
          Type.Literal('es-DO'),
          Type.Literal('es-EC'),
          Type.Literal('es-ES'),
          Type.Literal('es-GT'),
          Type.Literal('es-HN'),
          Type.Literal('es-MX'),
          Type.Literal('es-NI'),
          Type.Literal('es-PA'),
          Type.Literal('es-PE'),
          Type.Literal('es-PR'),
          Type.Literal('es-PY'),
          Type.Literal('es-SV'),
          Type.Literal('es-UY'),
          Type.Literal('es-VE'),
          Type.Literal('et-EE'),
          Type.Literal('eu-ES'),
          Type.Literal('fa-IR'),
          Type.Literal('fi-FI'),
          Type.Literal('fo-FO'),
          Type.Literal('fr-BE'),
          Type.Literal('fr-CA'),
          Type.Literal('fr-CH'),
          Type.Literal('fr-FR'),
          Type.Literal('fr-LU'),
          Type.Literal('fr-MC'),
          Type.Literal('gl-ES'),
          Type.Literal('gu-IN'),
          Type.Literal('he-IL'),
          Type.Literal('hi-IN'),
          Type.Literal('hr-BA'),
          Type.Literal('hr-HR'),
          Type.Literal('hu-HU'),
          Type.Literal('hy-AM'),
          Type.Literal('id-ID'),
          Type.Literal('is-IS'),
          Type.Literal('it-CH'),
          Type.Literal('it-IT'),
          Type.Literal('ja-JP'),
          Type.Literal('ka-GE'),
          Type.Literal('kk-KZ'),
          Type.Literal('kn-IN'),
          Type.Literal('ko-KR'),
          Type.Literal('ky-KG'),
          Type.Literal('lt-LT'),
          Type.Literal('lv-LV'),
          Type.Literal('mi-NZ'),
          Type.Literal('mn-MN'),
          Type.Literal('mr-IN'),
          Type.Literal('ms-BN'),
          Type.Literal('ms-MY'),
          Type.Literal('mt-MT'),
          Type.Literal('nl-BE'),
          Type.Literal('nl-NL'),
          Type.Literal('nn-NO'),
          Type.Literal('ns-ZA'),
          Type.Literal('pa-IN'),
          Type.Literal('pl-PL'),
          Type.Literal('ps-AR'),
          Type.Literal('pt-BR'),
          Type.Literal('pt-PT'),
          Type.Literal('ro-RO'),
          Type.Literal('ru-RU'),
          Type.Literal('sa-IN'),
          Type.Literal('sk-SK'),
          Type.Literal('sl-SI'),
          Type.Literal('sq-AL'),
          Type.Literal('sr-BA'),
          Type.Literal('sr-SP'),
          Type.Literal('sv-FI'),
          Type.Literal('sv-SE'),
          Type.Literal('sw-KE'),
          Type.Literal('ta-IN'),
          Type.Literal('te-IN'),
          Type.Literal('th-TH'),
          Type.Literal('tl-PH'),
          Type.Literal('tn-ZA'),
          Type.Literal('tr-TR'),
          Type.Literal('uk-UA'),
          Type.Literal('ur-PK'),
          Type.Literal('uz-UZ'),
          Type.Literal('vi-VN'),
          Type.Literal('zh-CN'),
          Type.Literal('zh-HK'),
          Type.Literal('zh-MO'),
          Type.Literal('zh-SG'),
          Type.Literal('zh-TW'),
          Type.Literal('zu-ZA'),
        ],
        { description: 'Language culture', default: 'en-US' },
      ),
    ),
    input: Type.String({ description: 'Source date and time' }),
  },
  { ref: 'inputDateTimeInfo', examples: [{ culture: 'en-GB', input: '03/10/2010 09:00:00' }] },
)

export type InputDateTimeInfo = Static<typeof InputDateTimeInfoSchema>

export const InputGenerateHashSchema = Type.Object(
  {
    algorithm: Type.Union(
      [
        Type.Literal('MD5'),
        Type.Literal('SHA1'),
        Type.Literal('SHA256'),
        Type.Literal('SHA384'),
        Type.Literal('SHA512'),
      ],
      { description: 'Hash algorithm' },
    ),
    input: Type.String({ description: 'Hash source string' }),
  },
  { ref: 'inputGenerateHash', examples: [{ algorithm: 'SHA256', source: 'text to hash' }] },
)

export type InputGenerateHash = Static<typeof InputGenerateHashSchema>

export const InputGenerateUniqueIDSchema = Type.Object(
  {
    uppercase: Type.Union([Type.Literal(true), Type.Literal(false)], {
      description: 'All uppercase alpha characters',
    }),
  },
  { ref: 'inputGenerateUniqueID', examples: [{ uppercase: true }] },
)

export type InputGenerateUniqueID = Static<typeof InputGenerateUniqueIDSchema>

export const InputJoinStringsSchema = Type.Object(
  {
    input: Type.Array(Type.String(), { description: 'Collection of strings to be joined' }),
    lower: Type.Union([Type.Literal(true), Type.Literal(false)], {
      description: 'Convert strings in collection to lowercase',
    }),
    separator: Type.String({ description: 'Separator character' }),
    trim: Type.Union([Type.Literal(true), Type.Literal(false)], {
      description: 'Trim strings in collection',
    }),
  },
  {
    ref: 'inputJoinStrings',
    examples: [{ input: ['The', 'brown', 'cow'], lower: true, separator: ';', trim: true }],
  },
)

export type InputJoinStrings = Static<typeof InputJoinStringsSchema>

export const InputJsonConversionCSVSchema = Type.Object(
  {
    header: Type.Optional(Type.Boolean({ description: 'Include header row', default: true })),
    input: Type.String({ description: 'JSON array object' }),
    omit: Type.Optional(Type.String({ description: 'Columns to omit (comma separated)' })),
    order: Type.Optional(Type.String({ description: 'Column order (comma separated)' })),
  },
  {
    ref: 'inputJsonConversionCSV',
    examples: [
      {
        header: true,
        input: [{ property1: 'value' }, { property2: 'value' }, { property3: 'value' }],
        omit: 'property1',
        order: 'property3,property2',
      },
    ],
  },
)

export type InputJsonConversionCSV = Static<typeof InputJsonConversionCSVSchema>

export const InputJsonConversionHTMLSchema = Type.Object(
  {
    alternate: Type.Optional(Type.String({ description: 'Alternate header row markup' })),
    attributes: Type.Optional(
      Type.String({ description: 'Optional table attributes (single quoted values)' }),
    ),
    header: Type.Optional(Type.Boolean({ description: 'Include header row', default: true })),
    input: Type.String({ description: 'JSON array object' }),
    omit: Type.Optional(Type.String({ description: 'Columns to omit (comma separated)' })),
    order: Type.Optional(Type.String({ description: 'Column order (comma separated)' })),
  },
  {
    ref: 'inputJsonConversionHTML',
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
  },
)

export type InputJsonConversionHTML = Static<typeof InputJsonConversionHTMLSchema>

export const InputJsonConversionXMLSchema = Type.Object(
  {
    input: Type.String({ description: 'JSON array object' }),
    root: Type.String({ description: 'Name of root node' }),
  },
  {
    ref: 'inputJsonConversionXML',
    examples: [
      {
        input: '{"property1":"value","property2":"value","property3":"value"}',
        root: 'Properties',
      },
    ],
  },
)

export type InputJsonConversionXML = Static<typeof InputJsonConversionXMLSchema>

export const InputMarketIndexSchema = Type.Object(
  {
    date: Type.Optional(
      Type.String({ description: 'Date (yyyy-MM-dd, leave empty for last trading day)' }),
    ),
    symbol: Type.Union(
      [
        Type.Literal('DJA.INDX (Dow Jones Composite Average)'),
        Type.Literal('DJI.INDX (Dow Jones Industrial Average)'),
        Type.Literal('DJT.INDX (Dow Jones Transportation)'),
        Type.Literal('DJUS.INDX (Dow Jones US)'),
        Type.Literal('DXY.INDX (US Dollar Index)'),
        Type.Literal('GDOW.INDX (Global Dow USD)'),
        Type.Literal('NY.INDX (NYSE US 100 Index)'),
        Type.Literal('NYA.INDX (NYSE Composite)'),
        Type.Literal('IXIC.INDX (NASDAQ Composite)'),
        Type.Literal('NDX.INDX (NASDAQ 100)'),
        Type.Literal('GSPC.INDX (S&P 500)'),
        Type.Literal('ES.INDX (S&P 500 Futures)'),
        Type.Literal('MID.INDX (S&P Midcap 400)'),
        Type.Literal('GPTSE.INDX (S&P TSX Composite Index [Canada])'),
        Type.Literal('FTSE.INDX (FTSE 100 Index [UK])'),
        Type.Literal('CDAXX.INDX (DAX Composite Index [Germany])'),
        Type.Literal('GDAXI.INDX (DAX Index [Germany])'),
        Type.Literal('HSCE.INDX (Hang Seng China Enterprise (CEI))'),
        Type.Literal('HSI.INDX (Hang Seng Index [Hong Kong])'),
        Type.Literal('N100.INDX (EuroNext 100)'),
        Type.Literal('N225.INDX (Nikkei 225 Index)'),
        Type.Literal('RTSI.INDX (RTSI Index [Russia])'),
        Type.Literal('SSEC.INDX (Shanghai Composite)'),
        Type.Literal('SSMI.INDX (Swiss Market Index)'),
      ],
      { description: 'Market index' },
    ),
  },
  { ref: 'inputMarketIndex', examples: [{ date: '2020-10-07T00:00:00.000Z', symbol: 'DJI.INDX' }] },
)

export type InputMarketIndex = Static<typeof InputMarketIndexSchema>

export const InputNumberRangeSchema = Type.Object(
  {
    end: Type.Number({ minimum: 0, description: 'End of range' }),
    start: Type.Number({ minimum: 0, description: 'Start of range' }),
  },
  { ref: 'inputNumberRange', examples: [{ end: 1000000, start: 1 }] },
)

export type InputNumberRange = Static<typeof InputNumberRangeSchema>

export const InputQRCodeSchema = Type.Object(
  {
    input: Type.String({ description: 'Text value(s) (vertical bar delimited by type)' }),
    payload: Type.Optional(
      Type.Union(
        [
          Type.Literal('Plain Text (string)'),
          Type.Literal('Bitcoin Payment (address|amount|label|message)'),
          Type.Literal('Bookmark (url|title)'),
          Type.Literal(
            "Calendar Event (subject|description|location|start|end|allDayEvent['true' or 'false']|format ['universal' or 'iCal'])",
          ),
          Type.Literal('Geolocation (latitude|longitude)'),
          Type.Literal('Mail (recipient|subject|message)'),
          Type.Literal('Phone Number (string)'),
          Type.Literal('SMS (number|message)'),
          Type.Literal('URL (string)'),
          Type.Literal("WiFi (ssid|password|authenticationMode ['WEP', 'WPA' or 'WPA2'])"),
        ],
        { description: 'Payload type', default: 'Plain Text (string)' },
      ),
    ),
  },
  {
    ref: 'inputQRCode',
    examples: [{ input: 'someone@example.com|Test message|This is a test.', payload: 'Mail' }],
  },
)

export type InputQRCode = Static<typeof InputQRCodeSchema>

export const InputRedactStringSchema = Type.Object(
  {
    regex: Type.Optional(
      Type.String({ description: 'Regular expression pattern for matching strings' }),
    ),
    source: Type.String({ description: 'String containing the complete text' }),
    value: Type.Optional(Type.String({ description: 'Individual string to redact' })),
    values: Type.Optional(
      Type.Array(Type.String(), { description: 'Collection of strings to redact' }),
    ),
  },
  {
    ref: 'inputRedactString',
    examples: [
      {
        regex: '[A-Za-z]{5}',
        source: 'The brown cow',
        value: 'brown',
        values: ['The', 'brown', 'cow'],
      },
    ],
  },
)

export type InputRedactString = Static<typeof InputRedactStringSchema>

export const InputReplaceStringSchema = Type.Object(
  {
    replacement: Type.String({ description: 'Replacement text' }),
    source: Type.String({ description: 'String containing the text to be replaced' }),
    value: Type.String({ description: 'Text to replace' }),
  },
  {
    ref: 'inputReplaceString',
    examples: [{ replacement: 'dog', source: 'The brown cow', value: 'cow' }],
  },
)

export type InputReplaceString = Static<typeof InputReplaceStringSchema>

export const InputSplitStringSchema = Type.Object(
  {
    characters: Type.String({
      description: 'One or more characters that will be used to split the text',
    }),
    input: Type.String({ description: 'Text to split' }),
  },
  { ref: 'inputSplitString', examples: [{ characters: ',', input: 'The,brown,cow' }] },
)

export type InputSplitString = Static<typeof InputSplitStringSchema>

export const InputStockPricesSchema = Type.Object(
  {
    date: Type.Optional(Type.String({ description: 'Date (yyyy-MM-dd, leave empty for latest)' })),
    exchange: Type.Optional(
      Type.Union(
        [
          Type.Literal('XNYS (New York Stock Exchange)'),
          Type.Literal('XNAS (NASDAQ Stock Exchange)'),
          Type.Literal('XBRU (Euronext Brussels)'),
          Type.Literal('XTSE (Toronto Stock Exchange)'),
          Type.Literal('XCNQ (Candadian Securities Exchange)'),
          Type.Literal('XSHG (Shanghai Stock Exchange)'),
          Type.Literal('XCSE (Copenhagen Stock Exchange)'),
          Type.Literal('XPAR (Euronext Paris)'),
          Type.Literal('XFRA (Deutsche Borse)'),
          Type.Literal('XHKG (Hong Kong Stock Exchange)'),
          Type.Literal('XNSE (National Stock Exchange India)'),
          Type.Literal('XTAE (Tel Aviv Stock Exchange)'),
          Type.Literal('XNGO (Nagoya Stock Exchange)'),
          Type.Literal('XFKA (Fukuoka Stock Exchange)'),
          Type.Literal('XSAP (Sapporo Stock Exchange)'),
          Type.Literal('XMEX (Mexican Stock Exchange)'),
          Type.Literal('XNZE (New Zealand Stock Exchange)'),
          Type.Literal('XLIS (Euronext Lisbon)'),
          Type.Literal('MISX (Moscow Stock Exchange)'),
          Type.Literal('XSES (Singapore Stock Exchange)'),
          Type.Literal('XLON (London Stock Exchange)'),
          Type.Literal('XASE (American Stock Exchange)'),
          Type.Literal('XASX (Australia Stock Exchange)'),
          Type.Literal('XDFM (Dubai Financial Market)'),
          Type.Literal('XBKK (Stock Exchange of Thailand)'),
          Type.Literal('XSWX (SIX Swiss Exchange)'),
          Type.Literal('XSTO (Stockholm Stock Exchange)'),
          Type.Literal('BMEX (Bolsas y Mercados Españoles)'),
          Type.Literal('XJSE (Johannesburg Stock Exchange)'),
        ],
        { description: 'Stock exchange' },
      ),
    ),
    symbols: Type.String({ description: 'Stock ticker symbols (comma-separated, max 20)' }),
  },
  {
    ref: 'inputStockPrices',
    examples: [
      {
        date: '2020-10-07T00:00:00.000Z',
        exchange: 'XNYS (New York Stock Exchange)',
        symbols: 'MMM,CVX',
      },
    ],
  },
)

export type InputStockPrices = Static<typeof InputStockPricesSchema>

export const InputStringSchema = Type.Object(
  { source: Type.String({ description: 'String variable or text value' }) },
  { ref: 'inputString', examples: [{ source: 'The brown cow' }] },
)

export type InputString = Static<typeof InputStringSchema>

export const InputStringComparisonSchema = Type.Object(
  {
    compare: Type.String({ description: 'Comparison string' }),
    input: Type.String({ description: 'Original string' }),
    lower: Type.Union([Type.Literal(true), Type.Literal(false)], {
      description: 'Convert strings to lowercase before comparison',
    }),
    trim: Type.Union([Type.Literal(true), Type.Literal(false)], {
      description: 'Trim strings before comparison',
    }),
  },
  {
    ref: 'inputStringComparison',
    examples: [{ compare: 'dog', input: 'Cow', lower: true, trim: true }],
  },
)

export type InputStringComparison = Static<typeof InputStringComparisonSchema>

export const InputStringContainsSchema = Type.Object(
  {
    find: Type.String({ description: 'Text to match' }),
    input: Type.String({ description: 'Text to search' }),
    lower: Type.Union([Type.Literal(true), Type.Literal(false)], {
      description: 'Convert strings to lowercase',
    }),
  },
  { ref: 'inputStringContains', examples: [{ find: 'cow', input: 'The brown cow', lower: true }] },
)

export type InputStringContains = Static<typeof InputStringContainsSchema>

export const InputStringToFileSchema = Type.Object(
  {
    extension: Type.Optional(
      Type.Union(
        [
          Type.Literal('TXT'),
          Type.Literal('CSV'),
          Type.Literal('HTML'),
          Type.Literal('XML'),
          Type.Literal('CSS'),
          Type.Literal('JSON'),
          Type.Literal('JS'),
        ],
        { description: 'File extension', default: 'TXT' },
      ),
    ),
    filename: Type.String({ description: 'Name of file (without extension)' }),
    input: Type.String({ description: 'Text string (body of file)' }),
  },
  {
    ref: 'inputStringToFile',
    examples: [{ extension: 'TXT', filename: 'Test', input: 'This is a test.' }],
  },
)

export type InputStringToFile = Static<typeof InputStringToFileSchema>

export const InputTextToSpeechSchema = Type.Object(
  {
    text: Type.String({ description: 'Text to convert (10,000 characters max)' }),
    type: Type.Optional(
      Type.Union([Type.Literal('PlainText'), Type.Literal('SSML')], {
        description: 'Text or file type',
        default: 'PlainText',
      }),
    ),
    voice: Type.Optional(
      Type.Union(
        [
          Type.Literal('ar-EG, Hoda (Female)'),
          Type.Literal('ar-SA, Naayf (Male)'),
          Type.Literal('bg-BG, Ivan (Male)'),
          Type.Literal('ca-ES, Herena (Female)'),
          Type.Literal('cs-CZ, Jakub (Male)'),
          Type.Literal('da-DK, Helle (Female)'),
          Type.Literal('de-AT, Michael (Male)'),
          Type.Literal('de-CH, Karsten (Male)'),
          Type.Literal('de-DE, Hedda (Female)'),
          Type.Literal('de-DE, Stefan (Male)'),
          Type.Literal('el-GR, Stefanos (Male)'),
          Type.Literal('en-AU, Catherine (Female)'),
          Type.Literal('en-AU, Hayley (Female)'),
          Type.Literal('en-CA, Heather (Female)'),
          Type.Literal('en-CA, Linda (Female)'),
          Type.Literal('en-GB, George (Male)'),
          Type.Literal('en-GB, Hazel (Female)'),
          Type.Literal('en-GB, Susan (Female)'),
          Type.Literal('en-IE, Sean (Male)'),
          Type.Literal('en-IN, Heera (Female)'),
          Type.Literal('en-IN, Priya (Female)'),
          Type.Literal('en-IN, Ravi (Male)'),
          Type.Literal('en-US, Aria (Female)'),
          Type.Literal('en-US, Benjamin (Male)'),
          Type.Literal('en-US, Guy (Male)'),
          Type.Literal('en-US, Zira (Female)'),
          Type.Literal('es-ES, Helena (Female)'),
          Type.Literal('es-ES, Laura (Female)'),
          Type.Literal('es-ES, Pablo (Male)'),
          Type.Literal('es-MX, Hilda (Female)'),
          Type.Literal('es-MX, Raul (Male)'),
          Type.Literal('fi-FI, Heidi (Female)'),
          Type.Literal('fr-CA, Caroline (Female)'),
          Type.Literal('fr-CA, Harmonie (Female)'),
          Type.Literal('fr-CH, Guillaume (Male)'),
          Type.Literal('fr-FR, Hortense (Female)'),
          Type.Literal('fr-FR, Julie (Female)'),
          Type.Literal('fr-FR, Paul (Male)'),
          Type.Literal('he-IL, Asaf (Male)'),
          Type.Literal('hi-IN, Hemant (Male)'),
          Type.Literal('hi-IN, Kalpana (Female)'),
          Type.Literal('hr-HR, Matej (Male)'),
          Type.Literal('hu-HU, Szabolcs (Male)'),
          Type.Literal('id-ID, Andika (Male)'),
          Type.Literal('it-IT, Cosimo (Male)'),
          Type.Literal('it-IT, Lucia (Female)'),
          Type.Literal('ja-JP, Ayumi (Female)'),
          Type.Literal('ja-JP, Haruka (Female)'),
          Type.Literal('ja-JP, Ichiro (Male)'),
          Type.Literal('ko-KR, Heami (Female)'),
          Type.Literal('ms-MY, Rizwan (Male)'),
          Type.Literal('nb-NO, Hulda (Female)'),
          Type.Literal('nl-NL, Hanna (Female)'),
          Type.Literal('pl-PL, Paulina (Female)'),
          Type.Literal('pt-BR, Daniel (Male)'),
          Type.Literal('pt-BR, Heloisa (Female)'),
          Type.Literal('pt-PT, Helia (Female)'),
          Type.Literal('ro-RO, Andrei (Male)'),
          Type.Literal('ru-RU, Ekaterina (Female)'),
          Type.Literal('ru-RU, Irina (Female)'),
          Type.Literal('ru-RU, Pavel (Male)'),
          Type.Literal('sk-SK, Filip (Male)'),
          Type.Literal('sl-SI, Lado (Male)'),
          Type.Literal('sv-SE, Hedvig (Female)'),
          Type.Literal('ta-IN, Valluvar (Male)'),
          Type.Literal('te-IN, Chitra (Female)'),
          Type.Literal('th-TH, Pattara (Male)'),
          Type.Literal('tr-TR, Seda (Female)'),
          Type.Literal('vi-VN, An (Male)'),
          Type.Literal('zh-CN, Huihui (Female)'),
          Type.Literal('zh-CN, Kangkang (Male)'),
          Type.Literal('zh-CN, Yaoyao (Female)'),
          Type.Literal('zh-HK, Danny (Male)'),
          Type.Literal('zh-HK, Tracy (Female)'),
          Type.Literal('zh-TW, HanHan (Female)'),
          Type.Literal('zh-TW, Yating (Female)'),
          Type.Literal('zh-TW, Zhiwei (Male)'),
        ],
        {
          description: 'Voice locale (must match language of input text)',
          default: 'en-US, Aria (Female)',
        },
      ),
    ),
  },
  {
    ref: 'inputTextToSpeech',
    examples: [{ text: 'This is sample text.', type: 'PlainText', voice: 'en-US, Aria (Female)' }],
  },
)

export type InputTextToSpeech = Static<typeof InputTextToSpeechSchema>

export const InputTranslateStringSchema = Type.Object(
  {
    input: Type.String({ description: 'String containing the text to be translated' }),
    language: Type.Union(
      [
        Type.Literal('Arabic'),
        Type.Literal('Chinese (Simplified)'),
        Type.Literal('Czech'),
        Type.Literal('Danish'),
        Type.Literal('Dutch'),
        Type.Literal('English'),
        Type.Literal('Finnish'),
        Type.Literal('French'),
        Type.Literal('German'),
        Type.Literal('Greek'),
        Type.Literal('Hindi'),
        Type.Literal('Hungarian'),
        Type.Literal('Italian'),
        Type.Literal('Japanese'),
        Type.Literal('Klingon'),
        Type.Literal('Korean'),
        Type.Literal('Norweigan'),
        Type.Literal('Polish'),
        Type.Literal('Portuguese'),
        Type.Literal('Russian'),
        Type.Literal('Spanish'),
        Type.Literal('Swedish'),
        Type.Literal('Turkish'),
        Type.Literal('Vietnamese'),
        Type.Literal('Welsh'),
      ],
      { description: 'Translation language' },
    ),
  },
  { ref: 'inputTranslateString', examples: [{ input: 'The brown cow', language: 'German' }] },
)

export type InputTranslateString = Static<typeof InputTranslateStringSchema>

export const InputTrimStringSchema = Type.Object(
  {
    source: Type.String({ description: 'String containing the text to be trimmed' }),
    type: Type.Union([Type.Literal('Start'), Type.Literal('End'), Type.Literal('Both')], {
      description: 'Type of white space to remove',
    }),
  },
  { ref: 'inputTrimString', examples: [{ source: '  The brown cow  ', type: 'Both' }] },
)

export type InputTrimString = Static<typeof InputTrimStringSchema>

export const InputVerifyHashSchema = Type.Object(
  {
    algorithm: Type.Union(
      [
        Type.Literal('MD5'),
        Type.Literal('SHA1'),
        Type.Literal('SHA256'),
        Type.Literal('SHA384'),
        Type.Literal('SHA512'),
      ],
      { description: 'Hash algorithm' },
    ),
    hash: Type.String({ description: 'Hashed result' }),
    input: Type.String({ description: 'Original source string' }),
  },
  {
    ref: 'inputVerifyHash',
    examples: [
      {
        algorithm: 'SHA256',
        hash: 'a52b8248f023cebd33aeeddda695f60d2561c0c9',
        source: 'this is a really good test',
      },
    ],
  },
)

export type InputVerifyHash = Static<typeof InputVerifyHashSchema>

export const InputXmlConversionJSONSchema = Type.Object(
  { input: Type.String({ description: 'XML string' }) },
  {
    ref: 'inputXmlConversionJSON',
    examples: [{ input: '<properties><property1>value</property1></properties>' }],
  },
)

export type InputXmlConversionJSON = Static<typeof InputXmlConversionJSONSchema>

export const OutputBooleanSchema = Type.Object(
  { result: Type.Optional(Type.Boolean({ description: 'Result' })) },
  { ref: 'outputBoolean', examples: [{ result: true }] },
)

export type OutputBoolean = Static<typeof OutputBooleanSchema>

export const OutputCollectionNumberSchema = Type.Object(
  {
    item: Type.Optional(Type.Number({ description: 'First Value' })),
    items: Type.Optional(Type.Array(Type.Number(), { description: 'All Values' })),
    status: Type.Optional(Type.Boolean({ description: 'Success' })),
  },
  {
    ref: 'outputCollectionNumber',
    examples: [{ item: 1.25, items: [1.25, 2.5, 3.75], status: false }],
  },
)

export type OutputCollectionNumber = Static<typeof OutputCollectionNumberSchema>

export const OutputCollectionResultSchema = Type.Object(
  {
    result: Type.Optional(Type.Array(Type.String(), { description: 'Modified collection result' })),
  },
  { ref: 'outputCollectionResult', examples: [{ result: ['a', 'b', 'c'] }] },
)

export type OutputCollectionResult = Static<typeof OutputCollectionResultSchema>

export const OutputCollectionStringSchema = Type.Object(
  {
    item: Type.Optional(Type.String({ description: 'First Value' })),
    items: Type.Optional(Type.Array(Type.String(), { description: 'All Values' })),
    status: Type.Optional(Type.Boolean({ description: 'Success' })),
  },
  {
    ref: 'outputCollectionString',
    examples: [{ item: 'string', items: ['string'], status: false }],
  },
)

export type OutputCollectionString = Static<typeof OutputCollectionStringSchema>

export const OutputDateDifferenceSchema = Type.Object(
  {
    days: Type.Optional(Type.Number({ description: 'Days' })),
    hours: Type.Optional(Type.Number({ description: 'Hours' })),
    milliseconds: Type.Optional(Type.Number({ description: 'Milliseconds' })),
    minutes: Type.Optional(Type.Number({ description: 'Minutes' })),
    months: Type.Optional(Type.Number({ description: 'Months' })),
    ticks: Type.Optional(Type.Number({ description: 'Ticks' })),
    totalDays: Type.Optional(Type.Number({ description: 'Total Days' })),
    totalHours: Type.Optional(Type.Number({ description: 'Total Hours' })),
    totalMilliseconds: Type.Optional(Type.Number({ description: 'Total Milliseconds' })),
    totalMinutes: Type.Optional(Type.Number({ description: 'Total Minutes' })),
    totalMonths: Type.Optional(Type.Number({ description: 'Total Months' })),
    totalSeconds: Type.Optional(Type.Number({ description: 'Total Seconds' })),
    totalYears: Type.Optional(Type.Number({ description: 'Total Years' })),
    years: Type.Optional(Type.Number({ description: 'Years' })),
  },
  {
    ref: 'outputDateDifference',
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
  },
)

export type OutputDateDifference = Static<typeof OutputDateDifferenceSchema>

export const OutputDateInfoSchema = Type.Object(
  {
    DayOfWeek: Type.Optional(Type.Number({ description: 'DayOfWeek' })),
    DayOfYear: Type.Optional(Type.Number({ description: 'DayOfYear' })),
    MinutesInDay: Type.Optional(Type.Number({ description: 'MinutesInDay' })),
    SecondsInDay: Type.Optional(Type.Number({ description: 'SecondsInDay' })),
    Ticks: Type.Optional(Type.Number({ description: 'Ticks' })),
    WeekOfYear: Type.Optional(Type.Number({ description: 'WeekOfYear' })),
  },
  {
    ref: 'outputDateInfo',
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
  },
)

export type OutputDateInfo = Static<typeof OutputDateInfoSchema>

export const OutputFileByteSchema = Type.Object(
  {
    result: Type.Optional(
      Type.String({
        pattern: '^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$',
        description: 'Result',
      }),
    ),
  },
  { ref: 'outputFileByte', examples: [{ result: 'Base64 encoded string (byte array)' }] },
)

export type OutputFileByte = Static<typeof OutputFileByteSchema>

export const OutputMarketIndexSchema = Type.Object(
  {
    adj_close: Type.Optional(Type.Number({ description: 'Adjusted close value' })),
    adj_high: Type.Optional(Type.Number({ description: 'Adjusted high value' })),
    adj_low: Type.Optional(Type.Number({ description: 'Adjusted low value' })),
    adj_open: Type.Optional(Type.Number({ description: 'Adjusted open value' })),
    adj_volume: Type.Optional(Type.Number({ description: 'Adjusted trading volume' })),
    close: Type.Optional(Type.Number({ description: 'Close value' })),
    date: Type.Optional(Type.String({ description: 'Date' })),
    exchange: Type.Optional(Type.String({ description: 'Market exchange' })),
    high: Type.Optional(Type.Number({ description: 'High value' })),
    low: Type.Optional(Type.Number({ description: 'Low value' })),
    open: Type.Optional(Type.Number({ description: 'Open value' })),
    symbol: Type.Optional(Type.String({ description: 'Index symbol' })),
    volume: Type.Optional(Type.Number({ description: 'Trading volume' })),
  },
  {
    ref: 'outputMarketIndex',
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
  },
)

export type OutputMarketIndex = Static<typeof OutputMarketIndexSchema>

export const OutputMultiCollectionSchema = Type.Object(
  {
    result1: Type.Optional(Type.Array(Type.String(), { description: 'First collection result' })),
    result2: Type.Optional(Type.Array(Type.String(), { description: 'Second collection result' })),
  },
  {
    ref: 'outputMultiCollection',
    examples: [{ result1: ['a', 'b', 'c'], result2: ['d', 'e', 'f'] }],
  },
)

export type OutputMultiCollection = Static<typeof OutputMultiCollectionSchema>

export const OutputNumberSchema = Type.Object(
  { result: Type.Optional(Type.Number({ description: 'Result' })) },
  { ref: 'outputNumber', examples: [{ result: 1 }] },
)

export type OutputNumber = Static<typeof OutputNumberSchema>

export const OutputStockPriceSchema = Type.Object(
  {
    result: Type.Optional(
      Type.Array(
        Type.Object({
          close: Type.Optional(Type.Number({ description: 'Close' })),
          date: Type.Optional(Type.String({ description: 'Date' })),
          exchange: Type.Optional(Type.String({ description: 'Stock exchange' })),
          high: Type.Optional(Type.Number({ description: 'High' })),
          low: Type.Optional(Type.Number({ description: 'Low' })),
          open: Type.Optional(Type.Number({ description: 'Open' })),
          symbol: Type.Optional(Type.String({ description: 'Ticker symbol' })),
          volume: Type.Optional(Type.Number({ description: 'Volume' })),
        }),
        { description: 'Stock price information' },
      ),
    ),
  },
  {
    ref: 'outputStockPrice',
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
  },
)

export type OutputStockPrice = Static<typeof OutputStockPriceSchema>

export const OutputStringSchema = Type.Object(
  { result: Type.Optional(Type.String({ description: 'Result' })) },
  { ref: 'outputString', examples: [{ result: 'string' }] },
)

export type OutputString = Static<typeof OutputStringSchema>

export const OutputStringArraySchema = Type.Object(
  { data: Type.Optional(Type.Array(Type.String(), { description: 'data' })) },
  { ref: 'outputStringArray', examples: [{ data: ['string'] }] },
)

export type OutputStringArray = Static<typeof OutputStringArraySchema>

export const ApiKeyHeaderSecurityScheme = { in: 'header', name: 'X-IBM-Client-Id', type: 'apiKey' }
