import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AntennaSchema = type({
  'ant?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Antenna pattern code. 1=Vertical dipole (Omni-directional)',
  ),
  'azi?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 360',
  ).describe('Antenna azimuth in degrees north'),
  'hbw?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 360',
  ).describe('Custom antenna horizontal beamwidth in degrees. For use only with ant=0'),
  'pol?': type("'h' | 'v'").describe('Antenna polarization as either h or v'),
  'tlt?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(-10)
    .atMost(90)
    .describe('Antenna tilt in degrees below the horizon (inverted)'),
  'txg?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(-10)
    .atMost(60)
    .describe('Transmitter antenna gain in dBi'),
  'txl?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .atMost(60)
    .describe('Feeder loss in dB'),
  'vbw?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 360',
  ).describe('Custom antenna vertical beamwidth in degrees. For use only with ant=0'),
})

export type Antenna = typeof AntennaSchema.infer

export const EnvironmentSchema = type({
  'cll?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2',
  ).describe('Clutter loss. 0=None/DSM only, 1=Hard / LOS mode, 2=Soft / NLOS mode'),
  'clm?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2',
  ).describe('Clutter mode. 0=None/DSM only, 1=System & custom clutter, 2=Custom clutter only'),
  'mat?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0.1)
    .atMost(9)
    .describe(
      'Clutter attenuation override in dB/m based on a tree block OR hollow building. Light foliage=0.1dB/m, brick=1.0dB/m, concrete=5dB/m',
    ),
})

export type Environment = typeof EnvironmentSchema.infer

export const FeatureSchema = type({
  'geometry?': 'string',
  'properties?': 'string',
  'type?': 'string',
})

export type Feature = typeof FeatureSchema.infer

export const ModelSchema = type({
  'cli?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 7',
  ).describe(
    'Radio climate for ITM model (1). 1: Equatorial (Congo) 2: Continental Subtropical (Sudan) 3: Maritime Subtropical (West coast of Africa) 4: Desert (Sahara) 5: Continental Temperate 6: Maritime Temperate, over land (UK and west coasts of US & EU) 7: Maritime Temperate, over sea',
  ),
  'ked?': type('number.integer >= 0 & number.integer <= 1').describe(
    'Knife edge diffraction for enhancing basic empirical models (Already in ITM)',
  ),
  'pe?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 3',
  ).describe(
    'Propagation model subtype/environment. 1=Conservative/Urban,2=Average/Suburban,3=Optimistic/rural',
  ),
  'pm?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 20',
  ).describe(
    'Propagation model. 1=Irregular Terrain Model, 2=Line of Sight (LOS), 3=Hata, 4=ECC33, 5=SUI Microwave, 6=COST231, 7=Free space path loss, 9=Ericsson9999, 10=Plane earth loss, 11=Egli.',
  ),
  'rel?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 50 & number.integer <= 99',
  ).describe('ITM model required reliability as %'),
  'ter?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 6',
  ).describe(
    'Terrain code for ITM model (1). 1=Water,2=Wet ground,3=Farmland,4=Forest/Average,5=Mountain/Sand,6=City/Poor ground',
  ),
})

export type Model = typeof ModelSchema.infer

export const OutputSchema = type({
  'ber?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 10',
  ).describe(
    'Bit error rate. 1=0.1, 2=0.01, 3=0.001, 4=0.0001,5=0.00001,6=0.000001. >6=Lora: 7=SF7,8=SF8,9=SF9,10=SF10,11=SF11,12=SF12',
  ),
  'col?': type('string').describe(
    'Colour schema code OR filename. 1 = Cellular (5), 2=Red, 3=Green, 4=Blue, 5=Microwave(7), 7=Custom RGB, 8=Automatic by frequency, 9=Greyscale / GIS, 10=Rainbow(24), 11=Green/Blue/Red, 13=Sub noise floor (10), 14=TV broadcasting (4), 15=Red threshold, 16=Green threshold, 17=Blue threshold. RAINBOW.dBm, CUSTOMSCHEMA.dBm..',
  ),
  'mod?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 11',
  ).describe(
    'Modulation. 1=4QAM,2=16QAM,3=64QAM,4=256QAM,5=1024QAM,6=BPSK,7=QPSK,8=8PSK,9=16PSK,10=32PSK,11=LoRa',
  ),
  'nf?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -120 & number.integer <= -90',
  ).describe('Noise floor in dBm for use with out=4 / SNR'),
  'out?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 4',
  ).describe('Measured units. 1=dB,2=dBm,3=dBuV,4=SNR'),
  'rad?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0.03)
    .atMost(300)
    .describe('Radius in kilometres for output'),
  'res?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 2 & number.integer <= 200',
  ).describe('Resolution in metres for output'),
  'units?': type("'metric' | 'imperial'").describe(
    'Distance units in either metres/kilometres (metric) or feet/miles (imperial)',
  ),
})

export type Output = typeof OutputSchema.infer

export const PointSchema = type({
  'alt?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0.1)
    .atMost(60000)
    .describe('Altitude above ground level in metres OR feet'),
  'lat?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(-89)
    .atMost(89)
    .describe('Latitude in decimal degrees'),
  'lon?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(-180)
    .atMost(180)
    .describe('Longitude in decimal degrees'),
})

export type Point = typeof PointSchema.infer

export const ReceiverSchema = type({
  'alt?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0.1)
    .atMost(60000)
    .describe('Altitude above ground level in metres OR feet'),
  'lat?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(-89)
    .atMost(89)
    .describe('Latitude in decimal degrees'),
  'lon?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(-180)
    .atMost(180)
    .describe('Longitude in decimal degrees'),
  'rxg?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(-10)
    .atMost(60)
    .describe('Receiver antenna gain in dBi'),
  'rxs?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(-140)
    .atMost(200)
    .describe("Receiver sensitivity/threshold in measured units defined by 'out' param"),
})

export type Receiver = typeof ReceiverSchema.infer

export const TransmitterSchema = type({
  'alt?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0.1)
    .atMost(60000)
    .describe('Altitude above ground level in metres OR feet'),
  'bwi?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0.1)
    .atMost(100)
    .describe(
      'Bandwidth in MHz. 1MHz has a noise floor of -114dBm. 10MHz = -104dBm, 20MHz = -101dBm',
    ),
  'frq?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(1)
    .atMost(100000)
    .describe('Centre frequency in megahertz'),
  'lat?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(-89)
    .atMost(89)
    .describe('Latitude in decimal degrees'),
  'lon?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(-180)
    .atMost(180)
    .describe('Longitude in decimal degrees'),
  'txw?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0.001)
    .atMost(2000000)
    .describe('Transmitter power in watts before the antenna'),
})

export type Transmitter = typeof TransmitterSchema.infer

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'key', type: 'apiKey' }

export const getArchiveDeleteHandler = defineHandler({
  query: {
    '~standard': type({
      cid: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getArchiveDeleteNetworkHandler = defineHandler({
  query: { '~standard': type({ nid: 'string' })['~standard'] },
})

export const getArchiveExportHandler = defineHandler({
  query: {
    '~standard': type({ file: 'string', fmt: "'kml' | 'kml' | 'kmzppa' | 'shp' | 'tiff'" })[
      '~standard'
    ],
  },
})

export const getArchiveListHandler = defineHandler({
  query: {
    '~standard': type({
      'n?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'e?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      's?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'w?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
    })['~standard'],
  },
})

export const postAreaHandler = defineHandler({
  json: {
    '~standard': type({
      'antenna?': AntennaSchema,
      'environment?': EnvironmentSchema,
      'model?': ModelSchema,
      'network?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))
        .describe('Network name/group'),
      'output?': OutputSchema,
      'receiver?': ReceiverSchema,
      'site?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))
        .describe('Site name'),
      'transmitter?': TransmitterSchema,
    })['~standard'],
  },
})

export const postClutterAddHandler = defineHandler({
  json: {
    '~standard': type({
      'features?': type(FeatureSchema).array(),
      'name?': 'string',
      'type?': 'string',
    })['~standard'],
  },
})

export const getInterferenceHandler = defineHandler({
  query: { '~standard': type({ network: 'string', name: 'string' })['~standard'] },
})

export const getMeshHandler = defineHandler({
  query: { '~standard': type({ network: 'string', name: 'string' })['~standard'] },
})

export const getNetworkHandler = defineHandler({
  query: {
    '~standard': type({
      net: 'string',
      nam: 'string',
      lat: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      lon: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      alt: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'rxg?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
    })['~standard'],
  },
})

export const postPathHandler = defineHandler({
  json: {
    '~standard': type({
      'antenna?': AntennaSchema,
      'environment?': EnvironmentSchema,
      'model?': ModelSchema,
      'network?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))
        .describe('Network name/group'),
      'output?': OutputSchema,
      'receiver?': ReceiverSchema,
      'site?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))
        .describe('Site name'),
      'transmitter?': TransmitterSchema,
    })['~standard'],
  },
})

export const postPointsHandler = defineHandler({
  json: {
    '~standard': type({
      'antenna?': AntennaSchema,
      'environment?': EnvironmentSchema,
      'model?': ModelSchema,
      'network?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))
        .describe('Network name/group'),
      'output?': OutputSchema,
      'points?': type(PointSchema).array(),
      'receiver?': ReceiverSchema,
      'site?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))
        .describe('Site name'),
      'transmitter?': TransmitterSchema,
    })['~standard'],
  },
})
