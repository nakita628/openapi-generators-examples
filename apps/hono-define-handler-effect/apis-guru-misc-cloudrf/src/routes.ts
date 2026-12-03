import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AntennaSchema = Schema.Struct({
  ant: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: 'Antenna pattern code. 1=Vertical dipole (Omni-directional)' }),
  azi: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(360),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Antenna azimuth in degrees north' }),
  hbw: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(360),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description: 'Custom antenna horizontal beamwidth in degrees. For use only with ant=0',
    }),
  pol: Schema.Literals(['h', 'v'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('v')))
    .annotate({ description: 'Antenna polarization as either h or v' }),
  tlt: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    Schema.isGreaterThanOrEqualTo(-10),
    Schema.isLessThanOrEqualTo(90),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Antenna tilt in degrees below the horizon (inverted)' }),
  txg: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    Schema.isGreaterThanOrEqualTo(-10),
    Schema.isLessThanOrEqualTo(60),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(2.15)))
    .annotate({ description: 'Transmitter antenna gain in dBi' }),
  txl: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(60),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Feeder loss in dB' }),
  vbw: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(360),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description: 'Custom antenna vertical beamwidth in degrees. For use only with ant=0',
    }),
})

export type Antenna = Schema.Schema.Type<typeof AntennaSchema>

export const EnvironmentSchema = Schema.Struct({
  cll: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
    .annotate({
      description: 'Clutter loss. 0=None/DSM only, 1=Hard / LOS mode, 2=Soft / NLOS mode',
    }),
  clm: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'Clutter mode. 0=None/DSM only, 1=System & custom clutter, 2=Custom clutter only',
    }),
  mat: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    Schema.isGreaterThanOrEqualTo(0.1),
    Schema.isLessThanOrEqualTo(9),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0.25)))
    .annotate({
      description:
        'Clutter attenuation override in dB/m based on a tree block OR hollow building. Light foliage=0.1dB/m, brick=1.0dB/m, concrete=5dB/m',
    }),
})

export type Environment = Schema.Schema.Type<typeof EnvironmentSchema>

export const FeatureSchema = Schema.Struct({
  geometry: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed("{'type':'Polygon','coordinates':[[]]}")),
  ),
  properties: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed("{'height':4,'material':1}")),
  ),
  type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Feature'))),
})

export type Feature = Schema.Schema.Type<typeof FeatureSchema>

export const ModelSchema = Schema.Struct({
  cli: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(7),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(6)))
    .annotate({
      description:
        'Radio climate for ITM model (1). 1: Equatorial (Congo) 2: Continental Subtropical (Sudan) 3: Maritime Subtropical (West coast of Africa) 4: Desert (Sahara) 5: Continental Temperate 6: Maritime Temperate, over land (UK and west coasts of US & EU) 7: Maritime Temperate, over sea',
    }),
  ked: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description: 'Knife edge diffraction for enhancing basic empirical models (Already in ITM)',
    }),
  pe: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(3),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
    .annotate({
      description:
        'Propagation model subtype/environment. 1=Conservative/Urban,2=Average/Suburban,3=Optimistic/rural',
    }),
  pm: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(20),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'Propagation model. 1=Irregular Terrain Model, 2=Line of Sight (LOS), 3=Hata, 4=ECC33, 5=SUI Microwave, 6=COST231, 7=Free space path loss, 9=Ericsson9999, 10=Plane earth loss, 11=Egli.',
    }),
  rel: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(50),
    Schema.isLessThanOrEqualTo(99),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(95)))
    .annotate({ description: 'ITM model required reliability as %' }),
  ter: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(6),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(4)))
    .annotate({
      description:
        'Terrain code for ITM model (1). 1=Water,2=Wet ground,3=Farmland,4=Forest/Average,5=Mountain/Sand,6=City/Poor ground',
    }),
})

export type Model = Schema.Schema.Type<typeof ModelSchema>

export const OutputSchema = Schema.Struct({
  ber: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(10),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description:
        'Bit error rate. 1=0.1, 2=0.01, 3=0.001, 4=0.0001,5=0.00001,6=0.000001. >6=Lora: 7=SF7,8=SF8,9=SF9,10=SF10,11=SF11,12=SF12',
    }),
  col: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('RAINBOW.dBm'))).annotate({
    description:
      'Colour schema code OR filename. 1 = Cellular (5), 2=Red, 3=Green, 4=Blue, 5=Microwave(7), 7=Custom RGB, 8=Automatic by frequency, 9=Greyscale / GIS, 10=Rainbow(24), 11=Green/Blue/Red, 13=Sub noise floor (10), 14=TV broadcasting (4), 15=Red threshold, 16=Green threshold, 17=Blue threshold. RAINBOW.dBm, CUSTOMSCHEMA.dBm..',
  }),
  mod: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(11),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description:
        'Modulation. 1=4QAM,2=16QAM,3=64QAM,4=256QAM,5=1024QAM,6=BPSK,7=QPSK,8=8PSK,9=16PSK,10=32PSK,11=LoRa',
    }),
  nf: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(-120),
    Schema.isLessThanOrEqualTo(-90),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(-114)))
    .annotate({ description: 'Noise floor in dBm for use with out=4 / SNR' }),
  out: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(4),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
    .annotate({ description: 'Measured units. 1=dB,2=dBm,3=dBuV,4=SNR' }),
  rad: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    Schema.isGreaterThanOrEqualTo(0.03),
    Schema.isLessThanOrEqualTo(300),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(5)))
    .annotate({ description: 'Radius in kilometres for output' }),
  res: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(2),
    Schema.isLessThanOrEqualTo(200),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
    .annotate({ description: 'Resolution in metres for output' }),
  units: Schema.Literals(['metric', 'imperial'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('metric')))
    .annotate({
      description: 'Distance units in either metres/kilometres (metric) or feet/miles (imperial)',
    }),
})

export type Output = Schema.Schema.Type<typeof OutputSchema>

export const PointSchema = Schema.Struct({
  alt: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    Schema.isGreaterThanOrEqualTo(0.1),
    Schema.isLessThanOrEqualTo(60000),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: 'Altitude above ground level in metres OR feet' }),
  lat: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    Schema.isGreaterThanOrEqualTo(-89),
    Schema.isLessThanOrEqualTo(89),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(38.916)))
    .annotate({ description: 'Latitude in decimal degrees' }),
  lon: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    Schema.isGreaterThanOrEqualTo(-180),
    Schema.isLessThanOrEqualTo(180),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(1.411)))
    .annotate({ description: 'Longitude in decimal degrees' }),
})

export type Point = Schema.Schema.Type<typeof PointSchema>

export const ReceiverSchema = Schema.Struct({
  alt: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    Schema.isGreaterThanOrEqualTo(0.1),
    Schema.isLessThanOrEqualTo(60000),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0.1)))
    .annotate({ description: 'Altitude above ground level in metres OR feet' }),
  lat: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    Schema.isGreaterThanOrEqualTo(-89),
    Schema.isLessThanOrEqualTo(89),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Latitude in decimal degrees' }),
  lon: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    Schema.isGreaterThanOrEqualTo(-180),
    Schema.isLessThanOrEqualTo(180),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Longitude in decimal degrees' }),
  rxg: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    Schema.isGreaterThanOrEqualTo(-10),
    Schema.isLessThanOrEqualTo(60),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(2.15)))
    .annotate({ description: 'Receiver antenna gain in dBi' }),
  rxs: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    Schema.isGreaterThanOrEqualTo(-140),
    Schema.isLessThanOrEqualTo(200),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(-90)))
    .annotate({
      description: "Receiver sensitivity/threshold in measured units defined by 'out' param",
    }),
})

export type Receiver = Schema.Schema.Type<typeof ReceiverSchema>

export const TransmitterSchema = Schema.Struct({
  alt: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    Schema.isGreaterThanOrEqualTo(0.1),
    Schema.isLessThanOrEqualTo(60000),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: 'Altitude above ground level in metres OR feet' }),
  bwi: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    Schema.isGreaterThanOrEqualTo(0.1),
    Schema.isLessThanOrEqualTo(100),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0.1)))
    .annotate({
      description:
        'Bandwidth in MHz. 1MHz has a noise floor of -114dBm. 10MHz = -104dBm, 20MHz = -101dBm',
    }),
  frq: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(100000),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(868)))
    .annotate({ description: 'Centre frequency in megahertz' }),
  lat: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    Schema.isGreaterThanOrEqualTo(-89),
    Schema.isLessThanOrEqualTo(89),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(38.916)))
    .annotate({ description: 'Latitude in decimal degrees' }),
  lon: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    Schema.isGreaterThanOrEqualTo(-180),
    Schema.isLessThanOrEqualTo(180),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(1.448)))
    .annotate({ description: 'Longitude in decimal degrees' }),
  txw: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    Schema.isGreaterThanOrEqualTo(0.001),
    Schema.isLessThanOrEqualTo(2000000),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0.1)))
    .annotate({ description: 'Transmitter power in watts before the antenna' }),
})

export type Transmitter = Schema.Schema.Type<typeof TransmitterSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'key', type: 'apiKey' }

export const getArchiveDeleteHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cid: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getArchiveDeleteNetworkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ nid: Schema.String })),
})

export const getArchiveExportHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.String,
      fmt: Schema.Literals(['kml', 'kml', 'kmzppa', 'shp', 'tiff']),
    }),
  ),
})

export const getArchiveListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      n: Schema.optionalKey(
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
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      e: Schema.optionalKey(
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
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      s: Schema.optionalKey(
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
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      w: Schema.optionalKey(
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
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
    }),
  ),
})

export const postAreaHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      antenna: Schema.optionalKey(AntennaSchema),
      environment: Schema.optionalKey(EnvironmentSchema),
      model: Schema.optionalKey(ModelSchema),
      network: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 24, {
          expected: 'a string of at most 24 characters',
        }),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed('Testing')))
        .annotate({ description: 'Network name/group' }),
      output: Schema.optionalKey(OutputSchema),
      receiver: Schema.optionalKey(ReceiverSchema),
      site: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 24, {
          expected: 'a string of at most 24 characters',
        }),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed('A1')))
        .annotate({ description: 'Site name' }),
      transmitter: Schema.optionalKey(TransmitterSchema),
    }),
  ),
})

export const postClutterAddHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      features: Schema.optionalKey(Schema.Array(FeatureSchema)),
      name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Clutter'))),
      type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('FeatureCollection'))),
    }),
  ),
})

export const getInterferenceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ network: Schema.String, name: Schema.String })),
})

export const getMeshHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ network: Schema.String, name: Schema.String })),
})

export const getNetworkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      net: Schema.String,
      nam: Schema.String,
      lat: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      lon: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      alt: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      rxg: Schema.optionalKey(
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
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
    }),
  ),
})

export const postPathHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      antenna: Schema.optionalKey(AntennaSchema),
      environment: Schema.optionalKey(EnvironmentSchema),
      model: Schema.optionalKey(ModelSchema),
      network: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 24, {
          expected: 'a string of at most 24 characters',
        }),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed('Testing')))
        .annotate({ description: 'Network name/group' }),
      output: Schema.optionalKey(OutputSchema),
      receiver: Schema.optionalKey(ReceiverSchema),
      site: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 24, {
          expected: 'a string of at most 24 characters',
        }),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed('Link')))
        .annotate({ description: 'Site name' }),
      transmitter: Schema.optionalKey(TransmitterSchema),
    }),
  ),
})

export const postPointsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      antenna: Schema.optionalKey(AntennaSchema),
      environment: Schema.optionalKey(EnvironmentSchema),
      model: Schema.optionalKey(ModelSchema),
      network: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 24, {
          expected: 'a string of at most 24 characters',
        }),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed('Testing')))
        .annotate({ description: 'Network name/group' }),
      output: Schema.optionalKey(OutputSchema),
      points: Schema.optionalKey(Schema.Array(PointSchema)),
      receiver: Schema.optionalKey(ReceiverSchema),
      site: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 24, {
          expected: 'a string of at most 24 characters',
        }),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed('Points')))
        .annotate({ description: 'Site name' }),
      transmitter: Schema.optionalKey(TransmitterSchema),
    }),
  ),
})
