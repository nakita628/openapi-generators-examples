import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AntennaSchema = z.object({
  ant: z
    .int32()
    .default(1)
    .meta({ description: 'Antenna pattern code. 1=Vertical dipole (Omni-directional)' })
    .exactOptional(),
  azi: z
    .int32()
    .min(0)
    .max(360)
    .default(0)
    .meta({ description: 'Antenna azimuth in degrees north' })
    .exactOptional(),
  hbw: z
    .int32()
    .min(0)
    .max(360)
    .default(0)
    .meta({
      description: 'Custom antenna horizontal beamwidth in degrees. For use only with ant=0',
    })
    .exactOptional(),
  pol: z
    .enum(['h', 'v'])
    .default('v')
    .meta({ description: 'Antenna polarization as either h or v' })
    .exactOptional(),
  tlt: z
    .float32()
    .min(-10)
    .max(90)
    .default(0)
    .meta({ description: 'Antenna tilt in degrees below the horizon (inverted)' })
    .exactOptional(),
  txg: z
    .float32()
    .min(-10)
    .max(60)
    .default(2.15)
    .meta({ description: 'Transmitter antenna gain in dBi' })
    .exactOptional(),
  txl: z
    .float32()
    .min(0)
    .max(60)
    .default(0)
    .meta({ description: 'Feeder loss in dB' })
    .exactOptional(),
  vbw: z
    .int32()
    .min(0)
    .max(360)
    .default(0)
    .meta({ description: 'Custom antenna vertical beamwidth in degrees. For use only with ant=0' })
    .exactOptional(),
})

export type Antenna = z.infer<typeof AntennaSchema>

export const EnvironmentSchema = z.object({
  cll: z
    .int32()
    .min(1)
    .max(2)
    .default(2)
    .meta({ description: 'Clutter loss. 0=None/DSM only, 1=Hard / LOS mode, 2=Soft / NLOS mode' })
    .exactOptional(),
  clm: z
    .int32()
    .min(1)
    .max(2)
    .default(1)
    .meta({
      description:
        'Clutter mode. 0=None/DSM only, 1=System & custom clutter, 2=Custom clutter only',
    })
    .exactOptional(),
  mat: z
    .float32()
    .min(0.1)
    .max(9)
    .default(0.25)
    .meta({
      description:
        'Clutter attenuation override in dB/m based on a tree block OR hollow building. Light foliage=0.1dB/m, brick=1.0dB/m, concrete=5dB/m',
    })
    .exactOptional(),
})

export type Environment = z.infer<typeof EnvironmentSchema>

export const FeatureSchema = z.object({
  geometry: z.string().default("{'type':'Polygon','coordinates':[[]]}").exactOptional(),
  properties: z.string().default("{'height':4,'material':1}").exactOptional(),
  type: z.string().default('Feature').exactOptional(),
})

export type Feature = z.infer<typeof FeatureSchema>

export const ModelSchema = z.object({
  cli: z
    .int32()
    .min(1)
    .max(7)
    .default(6)
    .meta({
      description:
        'Radio climate for ITM model (1). 1: Equatorial (Congo) 2: Continental Subtropical (Sudan) 3: Maritime Subtropical (West coast of Africa) 4: Desert (Sahara) 5: Continental Temperate 6: Maritime Temperate, over land (UK and west coasts of US & EU) 7: Maritime Temperate, over sea',
    })
    .exactOptional(),
  ked: z
    .int()
    .min(0)
    .max(1)
    .default(0)
    .meta({
      description: 'Knife edge diffraction for enhancing basic empirical models (Already in ITM)',
    })
    .exactOptional(),
  pe: z
    .int32()
    .min(1)
    .max(3)
    .default(2)
    .meta({
      description:
        'Propagation model subtype/environment. 1=Conservative/Urban,2=Average/Suburban,3=Optimistic/rural',
    })
    .exactOptional(),
  pm: z
    .int32()
    .min(1)
    .max(20)
    .default(1)
    .meta({
      description:
        'Propagation model. 1=Irregular Terrain Model, 2=Line of Sight (LOS), 3=Hata, 4=ECC33, 5=SUI Microwave, 6=COST231, 7=Free space path loss, 9=Ericsson9999, 10=Plane earth loss, 11=Egli.',
    })
    .exactOptional(),
  rel: z
    .int32()
    .min(50)
    .max(99)
    .default(95)
    .meta({ description: 'ITM model required reliability as %' })
    .exactOptional(),
  ter: z
    .int32()
    .min(1)
    .max(6)
    .default(4)
    .meta({
      description:
        'Terrain code for ITM model (1). 1=Water,2=Wet ground,3=Farmland,4=Forest/Average,5=Mountain/Sand,6=City/Poor ground',
    })
    .exactOptional(),
})

export type Model = z.infer<typeof ModelSchema>

export const OutputSchema = z.object({
  ber: z
    .int32()
    .min(0)
    .max(10)
    .default(0)
    .meta({
      description:
        'Bit error rate. 1=0.1, 2=0.01, 3=0.001, 4=0.0001,5=0.00001,6=0.000001. >6=Lora: 7=SF7,8=SF8,9=SF9,10=SF10,11=SF11,12=SF12',
    })
    .exactOptional(),
  col: z
    .string()
    .default('RAINBOW.dBm')
    .meta({
      description:
        'Colour schema code OR filename. 1 = Cellular (5), 2=Red, 3=Green, 4=Blue, 5=Microwave(7), 7=Custom RGB, 8=Automatic by frequency, 9=Greyscale / GIS, 10=Rainbow(24), 11=Green/Blue/Red, 13=Sub noise floor (10), 14=TV broadcasting (4), 15=Red threshold, 16=Green threshold, 17=Blue threshold. RAINBOW.dBm, CUSTOMSCHEMA.dBm..',
    })
    .exactOptional(),
  mod: z
    .int32()
    .min(1)
    .max(11)
    .default(0)
    .meta({
      description:
        'Modulation. 1=4QAM,2=16QAM,3=64QAM,4=256QAM,5=1024QAM,6=BPSK,7=QPSK,8=8PSK,9=16PSK,10=32PSK,11=LoRa',
    })
    .exactOptional(),
  nf: z
    .int32()
    .min(-120)
    .max(-90)
    .default(-114)
    .meta({ description: 'Noise floor in dBm for use with out=4 / SNR' })
    .exactOptional(),
  out: z
    .int32()
    .min(1)
    .max(4)
    .default(2)
    .meta({ description: 'Measured units. 1=dB,2=dBm,3=dBuV,4=SNR' })
    .exactOptional(),
  rad: z
    .float32()
    .min(0.03)
    .max(300)
    .default(5)
    .meta({ description: 'Radius in kilometres for output' })
    .exactOptional(),
  res: z
    .int32()
    .min(2)
    .max(200)
    .default(10)
    .meta({ description: 'Resolution in metres for output' })
    .exactOptional(),
  units: z
    .enum(['metric', 'imperial'])
    .default('metric')
    .meta({
      description: 'Distance units in either metres/kilometres (metric) or feet/miles (imperial)',
    })
    .exactOptional(),
})

export type Output = z.infer<typeof OutputSchema>

export const PointSchema = z.object({
  alt: z
    .float32()
    .min(0.1)
    .max(60000)
    .default(1)
    .meta({ description: 'Altitude above ground level in metres OR feet' })
    .exactOptional(),
  lat: z
    .float32()
    .min(-89)
    .max(89)
    .default(38.916)
    .meta({ description: 'Latitude in decimal degrees' })
    .exactOptional(),
  lon: z
    .float32()
    .min(-180)
    .max(180)
    .default(1.411)
    .meta({ description: 'Longitude in decimal degrees' })
    .exactOptional(),
})

export type Point = z.infer<typeof PointSchema>

export const ReceiverSchema = z.object({
  alt: z
    .float32()
    .min(0.1)
    .max(60000)
    .default(0.1)
    .meta({ description: 'Altitude above ground level in metres OR feet' })
    .exactOptional(),
  lat: z
    .float32()
    .min(-89)
    .max(89)
    .default(0)
    .meta({ description: 'Latitude in decimal degrees' })
    .exactOptional(),
  lon: z
    .float32()
    .min(-180)
    .max(180)
    .default(0)
    .meta({ description: 'Longitude in decimal degrees' })
    .exactOptional(),
  rxg: z
    .float32()
    .min(-10)
    .max(60)
    .default(2.15)
    .meta({ description: 'Receiver antenna gain in dBi' })
    .exactOptional(),
  rxs: z
    .float32()
    .min(-140)
    .max(200)
    .default(-90)
    .meta({
      description: "Receiver sensitivity/threshold in measured units defined by 'out' param",
    })
    .exactOptional(),
})

export type Receiver = z.infer<typeof ReceiverSchema>

export const TransmitterSchema = z.object({
  alt: z
    .float32()
    .min(0.1)
    .max(60000)
    .default(1)
    .meta({ description: 'Altitude above ground level in metres OR feet' })
    .exactOptional(),
  bwi: z
    .float32()
    .min(0.1)
    .max(100)
    .default(0.1)
    .meta({
      description:
        'Bandwidth in MHz. 1MHz has a noise floor of -114dBm. 10MHz = -104dBm, 20MHz = -101dBm',
    })
    .exactOptional(),
  frq: z
    .float32()
    .min(1)
    .max(100000)
    .default(868)
    .meta({ description: 'Centre frequency in megahertz' })
    .exactOptional(),
  lat: z
    .float32()
    .min(-89)
    .max(89)
    .default(38.916)
    .meta({ description: 'Latitude in decimal degrees' })
    .exactOptional(),
  lon: z
    .float32()
    .min(-180)
    .max(180)
    .default(1.448)
    .meta({ description: 'Longitude in decimal degrees' })
    .exactOptional(),
  txw: z
    .float32()
    .min(0.001)
    .max(2000000)
    .default(0.1)
    .meta({ description: 'Transmitter power in watts before the antenna' })
    .exactOptional(),
})

export type Transmitter = z.infer<typeof TransmitterSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'key', type: 'apiKey' }

export const getArchiveDeleteHandler = defineHandler({
  query: z.object({
    cid: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getArchiveDeleteNetworkHandler = defineHandler({
  query: z.object({ nid: z.string() }),
})

export const getArchiveExportHandler = defineHandler({
  query: z.object({ file: z.string(), fmt: z.enum(['kml', 'kml', 'kmzppa', 'shp', 'tiff']) }),
})

export const getArchiveListHandler = defineHandler({
  query: z.object({
    n: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    e: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    s: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    w: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
  }),
})

export const postAreaHandler = defineHandler({
  json: z.object({
    antenna: AntennaSchema.exactOptional(),
    environment: EnvironmentSchema.exactOptional(),
    model: ModelSchema.exactOptional(),
    network: z
      .string()
      .min(1)
      .max(24)
      .default('Testing')
      .meta({ description: 'Network name/group' })
      .exactOptional(),
    output: OutputSchema.exactOptional(),
    receiver: ReceiverSchema.exactOptional(),
    site: z
      .string()
      .min(1)
      .max(24)
      .default('A1')
      .meta({ description: 'Site name' })
      .exactOptional(),
    transmitter: TransmitterSchema.exactOptional(),
  }),
})

export const postClutterAddHandler = defineHandler({
  json: z.object({
    features: z.array(FeatureSchema).exactOptional(),
    name: z.string().default('Clutter').exactOptional(),
    type: z.string().default('FeatureCollection').exactOptional(),
  }),
})

export const getInterferenceHandler = defineHandler({
  query: z.object({ network: z.string(), name: z.string() }),
})

export const getMeshHandler = defineHandler({
  query: z.object({ network: z.string(), name: z.string() }),
})

export const getNetworkHandler = defineHandler({
  query: z.object({
    net: z.string(),
    nam: z.string(),
    lat: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.float32(),
    ),
    lon: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.float32(),
    ),
    alt: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    rxg: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
  }),
})

export const postPathHandler = defineHandler({
  json: z.object({
    antenna: AntennaSchema.exactOptional(),
    environment: EnvironmentSchema.exactOptional(),
    model: ModelSchema.exactOptional(),
    network: z
      .string()
      .min(1)
      .max(24)
      .default('Testing')
      .meta({ description: 'Network name/group' })
      .exactOptional(),
    output: OutputSchema.exactOptional(),
    receiver: ReceiverSchema.exactOptional(),
    site: z
      .string()
      .min(1)
      .max(24)
      .default('Link')
      .meta({ description: 'Site name' })
      .exactOptional(),
    transmitter: TransmitterSchema.exactOptional(),
  }),
})

export const postPointsHandler = defineHandler({
  json: z.object({
    antenna: AntennaSchema.exactOptional(),
    environment: EnvironmentSchema.exactOptional(),
    model: ModelSchema.exactOptional(),
    network: z
      .string()
      .min(1)
      .max(24)
      .default('Testing')
      .meta({ description: 'Network name/group' })
      .exactOptional(),
    output: OutputSchema.exactOptional(),
    points: z.array(PointSchema).exactOptional(),
    receiver: ReceiverSchema.exactOptional(),
    site: z
      .string()
      .min(1)
      .max(24)
      .default('Points')
      .meta({ description: 'Site name' })
      .exactOptional(),
    transmitter: TransmitterSchema.exactOptional(),
  }),
})
