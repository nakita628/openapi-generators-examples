import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AntennaSchema = v.object({
  ant: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)), 1),
    v.description('Antenna pattern code. 1=Vertical dipole (Omni-directional)'),
  ),
  azi: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(360),
      ),
      0,
    ),
    v.description('Antenna azimuth in degrees north'),
  ),
  hbw: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(360),
      ),
      0,
    ),
    v.description('Custom antenna horizontal beamwidth in degrees. For use only with ant=0'),
  ),
  pol: v.pipe(
    v.optional(v.picklist(['h', 'v']), 'v'),
    v.description('Antenna polarization as either h or v'),
  ),
  tlt: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(-10),
        v.maxValue(90),
      ),
      0,
    ),
    v.description('Antenna tilt in degrees below the horizon (inverted)'),
  ),
  txg: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(-10),
        v.maxValue(60),
      ),
      2.15,
    ),
    v.description('Transmitter antenna gain in dBi'),
  ),
  txl: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(0),
        v.maxValue(60),
      ),
      0,
    ),
    v.description('Feeder loss in dB'),
  ),
  vbw: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(360),
      ),
      0,
    ),
    v.description('Custom antenna vertical beamwidth in degrees. For use only with ant=0'),
  ),
})

export type Antenna = v.InferOutput<typeof AntennaSchema>

export const EnvironmentSchema = v.object({
  cll: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2),
      ),
      2,
    ),
    v.description('Clutter loss. 0=None/DSM only, 1=Hard / LOS mode, 2=Soft / NLOS mode'),
  ),
  clm: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2),
      ),
      1,
    ),
    v.description(
      'Clutter mode. 0=None/DSM only, 1=System & custom clutter, 2=Custom clutter only',
    ),
  ),
  mat: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(0.1),
        v.maxValue(9),
      ),
      0.25,
    ),
    v.description(
      'Clutter attenuation override in dB/m based on a tree block OR hollow building. Light foliage=0.1dB/m, brick=1.0dB/m, concrete=5dB/m',
    ),
  ),
})

export type Environment = v.InferOutput<typeof EnvironmentSchema>

export const FeatureSchema = v.object({
  geometry: v.optional(v.string(), "{'type':'Polygon','coordinates':[[]]}"),
  properties: v.optional(v.string(), "{'height':4,'material':1}"),
  type: v.optional(v.string(), 'Feature'),
})

export type Feature = v.InferOutput<typeof FeatureSchema>

export const ModelSchema = v.object({
  cli: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(7),
      ),
      6,
    ),
    v.description(
      'Radio climate for ITM model (1). 1: Equatorial (Congo) 2: Continental Subtropical (Sudan) 3: Maritime Subtropical (West coast of Africa) 4: Desert (Sahara) 5: Continental Temperate 6: Maritime Temperate, over land (UK and west coasts of US & EU) 7: Maritime Temperate, over sea',
    ),
  ),
  ked: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1)), 0),
    v.description('Knife edge diffraction for enhancing basic empirical models (Already in ITM)'),
  ),
  pe: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(3),
      ),
      2,
    ),
    v.description(
      'Propagation model subtype/environment. 1=Conservative/Urban,2=Average/Suburban,3=Optimistic/rural',
    ),
  ),
  pm: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(20),
      ),
      1,
    ),
    v.description(
      'Propagation model. 1=Irregular Terrain Model, 2=Line of Sight (LOS), 3=Hata, 4=ECC33, 5=SUI Microwave, 6=COST231, 7=Free space path loss, 9=Ericsson9999, 10=Plane earth loss, 11=Egli.',
    ),
  ),
  rel: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(50),
        v.maxValue(99),
      ),
      95,
    ),
    v.description('ITM model required reliability as %'),
  ),
  ter: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(6),
      ),
      4,
    ),
    v.description(
      'Terrain code for ITM model (1). 1=Water,2=Wet ground,3=Farmland,4=Forest/Average,5=Mountain/Sand,6=City/Poor ground',
    ),
  ),
})

export type Model = v.InferOutput<typeof ModelSchema>

export const OutputSchema = v.object({
  ber: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(10),
      ),
      0,
    ),
    v.description(
      'Bit error rate. 1=0.1, 2=0.01, 3=0.001, 4=0.0001,5=0.00001,6=0.000001. >6=Lora: 7=SF7,8=SF8,9=SF9,10=SF10,11=SF11,12=SF12',
    ),
  ),
  col: v.pipe(
    v.optional(v.string(), 'RAINBOW.dBm'),
    v.description(
      'Colour schema code OR filename. 1 = Cellular (5), 2=Red, 3=Green, 4=Blue, 5=Microwave(7), 7=Custom RGB, 8=Automatic by frequency, 9=Greyscale / GIS, 10=Rainbow(24), 11=Green/Blue/Red, 13=Sub noise floor (10), 14=TV broadcasting (4), 15=Red threshold, 16=Green threshold, 17=Blue threshold. RAINBOW.dBm, CUSTOMSCHEMA.dBm..',
    ),
  ),
  mod: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(11),
      ),
      0,
    ),
    v.description(
      'Modulation. 1=4QAM,2=16QAM,3=64QAM,4=256QAM,5=1024QAM,6=BPSK,7=QPSK,8=8PSK,9=16PSK,10=32PSK,11=LoRa',
    ),
  ),
  nf: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(-120),
        v.maxValue(-90),
      ),
      -114,
    ),
    v.description('Noise floor in dBm for use with out=4 / SNR'),
  ),
  out: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(4),
      ),
      2,
    ),
    v.description('Measured units. 1=dB,2=dBm,3=dBuV,4=SNR'),
  ),
  rad: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(0.03),
        v.maxValue(300),
      ),
      5,
    ),
    v.description('Radius in kilometres for output'),
  ),
  res: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(2),
        v.maxValue(200),
      ),
      10,
    ),
    v.description('Resolution in metres for output'),
  ),
  units: v.pipe(
    v.optional(v.picklist(['metric', 'imperial']), 'metric'),
    v.description('Distance units in either metres/kilometres (metric) or feet/miles (imperial)'),
  ),
})

export type Output = v.InferOutput<typeof OutputSchema>

export const PointSchema = v.object({
  alt: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(0.1),
        v.maxValue(60000),
      ),
      1,
    ),
    v.description('Altitude above ground level in metres OR feet'),
  ),
  lat: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(-89),
        v.maxValue(89),
      ),
      38.916,
    ),
    v.description('Latitude in decimal degrees'),
  ),
  lon: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(-180),
        v.maxValue(180),
      ),
      1.411,
    ),
    v.description('Longitude in decimal degrees'),
  ),
})

export type Point = v.InferOutput<typeof PointSchema>

export const ReceiverSchema = v.object({
  alt: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(0.1),
        v.maxValue(60000),
      ),
      0.1,
    ),
    v.description('Altitude above ground level in metres OR feet'),
  ),
  lat: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(-89),
        v.maxValue(89),
      ),
      0,
    ),
    v.description('Latitude in decimal degrees'),
  ),
  lon: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(-180),
        v.maxValue(180),
      ),
      0,
    ),
    v.description('Longitude in decimal degrees'),
  ),
  rxg: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(-10),
        v.maxValue(60),
      ),
      2.15,
    ),
    v.description('Receiver antenna gain in dBi'),
  ),
  rxs: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(-140),
        v.maxValue(200),
      ),
      -90,
    ),
    v.description("Receiver sensitivity/threshold in measured units defined by 'out' param"),
  ),
})

export type Receiver = v.InferOutput<typeof ReceiverSchema>

export const TransmitterSchema = v.object({
  alt: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(0.1),
        v.maxValue(60000),
      ),
      1,
    ),
    v.description('Altitude above ground level in metres OR feet'),
  ),
  bwi: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(0.1),
        v.maxValue(100),
      ),
      0.1,
    ),
    v.description(
      'Bandwidth in MHz. 1MHz has a noise floor of -114dBm. 10MHz = -104dBm, 20MHz = -101dBm',
    ),
  ),
  frq: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(1),
        v.maxValue(100000),
      ),
      868,
    ),
    v.description('Centre frequency in megahertz'),
  ),
  lat: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(-89),
        v.maxValue(89),
      ),
      38.916,
    ),
    v.description('Latitude in decimal degrees'),
  ),
  lon: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(-180),
        v.maxValue(180),
      ),
      1.448,
    ),
    v.description('Longitude in decimal degrees'),
  ),
  txw: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(0.001),
        v.maxValue(2000000),
      ),
      0.1,
    ),
    v.description('Transmitter power in watts before the antenna'),
  ),
})

export type Transmitter = v.InferOutput<typeof TransmitterSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'key', type: 'apiKey' }

export const getArchiveDeleteHandler = defineHandler({
  query: v.object({
    cid: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getArchiveDeleteNetworkHandler = defineHandler({
  query: v.object({ nid: v.string() }),
})

export const getArchiveExportHandler = defineHandler({
  query: v.object({ file: v.string(), fmt: v.picklist(['kml', 'kml', 'kmzppa', 'shp', 'tiff']) }),
})

export const getArchiveListHandler = defineHandler({
  query: v.partial(
    v.object({
      n: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      e: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      s: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      w: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    }),
  ),
})

export const postAreaHandler = defineHandler({
  json: v.object({
    antenna: v.optional(AntennaSchema),
    environment: v.optional(EnvironmentSchema),
    model: v.optional(ModelSchema),
    network: v.pipe(
      v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(24)), 'Testing'),
      v.description('Network name/group'),
    ),
    output: v.optional(OutputSchema),
    receiver: v.optional(ReceiverSchema),
    site: v.pipe(
      v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(24)), 'A1'),
      v.description('Site name'),
    ),
    transmitter: v.optional(TransmitterSchema),
  }),
})

export const postClutterAddHandler = defineHandler({
  json: v.object({
    features: v.optional(v.array(FeatureSchema)),
    name: v.optional(v.string(), 'Clutter'),
    type: v.optional(v.string(), 'FeatureCollection'),
  }),
})

export const getInterferenceHandler = defineHandler({
  query: v.object({ network: v.string(), name: v.string() }),
})

export const getMeshHandler = defineHandler({
  query: v.object({ network: v.string(), name: v.string() }),
})

export const getNetworkHandler = defineHandler({
  query: v.object({
    net: v.string(),
    nam: v.string(),
    lat: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({
        type: 'number',
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
      }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    lon: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({
        type: 'number',
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
      }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    alt: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    rxg: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
  }),
})

export const postPathHandler = defineHandler({
  json: v.object({
    antenna: v.optional(AntennaSchema),
    environment: v.optional(EnvironmentSchema),
    model: v.optional(ModelSchema),
    network: v.pipe(
      v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(24)), 'Testing'),
      v.description('Network name/group'),
    ),
    output: v.optional(OutputSchema),
    receiver: v.optional(ReceiverSchema),
    site: v.pipe(
      v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(24)), 'Link'),
      v.description('Site name'),
    ),
    transmitter: v.optional(TransmitterSchema),
  }),
})

export const postPointsHandler = defineHandler({
  json: v.object({
    antenna: v.optional(AntennaSchema),
    environment: v.optional(EnvironmentSchema),
    model: v.optional(ModelSchema),
    network: v.pipe(
      v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(24)), 'Testing'),
      v.description('Network name/group'),
    ),
    output: v.optional(OutputSchema),
    points: v.optional(v.array(PointSchema)),
    receiver: v.optional(ReceiverSchema),
    site: v.pipe(
      v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(24)), 'Points'),
      v.description('Site name'),
    ),
    transmitter: v.optional(TransmitterSchema),
  }),
})
