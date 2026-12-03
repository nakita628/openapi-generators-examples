import { Type, type Static } from 'typebox'

export const AntennaSchema = Type.Object(
  {
    ant: Type.Optional(
      Type.Integer({
        description: 'Antenna pattern code. 1=Vertical dipole (Omni-directional)',
        default: 1,
      }),
    ),
    azi: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 360,
        description: 'Antenna azimuth in degrees north',
        default: 0,
      }),
    ),
    hbw: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 360,
        description: 'Custom antenna horizontal beamwidth in degrees. For use only with ant=0',
        default: 0,
      }),
    ),
    pol: Type.Optional(
      Type.Union([Type.Literal('h'), Type.Literal('v')], {
        description: 'Antenna polarization as either h or v',
        default: 'v',
      }),
    ),
    tlt: Type.Optional(
      Type.Number({
        minimum: -10,
        maximum: 90,
        description: 'Antenna tilt in degrees below the horizon (inverted)',
        default: 0,
      }),
    ),
    txg: Type.Optional(
      Type.Number({
        minimum: -10,
        maximum: 60,
        description: 'Transmitter antenna gain in dBi',
        default: 2.15,
      }),
    ),
    txl: Type.Optional(
      Type.Number({ minimum: 0, maximum: 60, description: 'Feeder loss in dB', default: 0 }),
    ),
    vbw: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 360,
        description: 'Custom antenna vertical beamwidth in degrees. For use only with ant=0',
        default: 0,
      }),
    ),
  },
  { ref: 'Antenna' },
)

export type Antenna = Static<typeof AntennaSchema>

export const EnvironmentSchema = Type.Object(
  {
    cll: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2,
        description: 'Clutter loss. 0=None/DSM only, 1=Hard / LOS mode, 2=Soft / NLOS mode',
        default: 2,
      }),
    ),
    clm: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2,
        description:
          'Clutter mode. 0=None/DSM only, 1=System & custom clutter, 2=Custom clutter only',
        default: 1,
      }),
    ),
    mat: Type.Optional(
      Type.Number({
        minimum: 0.1,
        maximum: 9,
        description:
          'Clutter attenuation override in dB/m based on a tree block OR hollow building. Light foliage=0.1dB/m, brick=1.0dB/m, concrete=5dB/m',
        default: 0.25,
      }),
    ),
  },
  { ref: 'Environment' },
)

export type Environment = Static<typeof EnvironmentSchema>

export const FeatureSchema = Type.Object(
  {
    geometry: Type.Optional(Type.String({ default: "{'type':'Polygon','coordinates':[[]]}" })),
    properties: Type.Optional(Type.String({ default: "{'height':4,'material':1}" })),
    type: Type.Optional(Type.String({ default: 'Feature' })),
  },
  { ref: 'Feature' },
)

export type Feature = Static<typeof FeatureSchema>

export const ModelSchema = Type.Object(
  {
    cli: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 7,
        description:
          'Radio climate for ITM model (1). 1: Equatorial (Congo) 2: Continental Subtropical (Sudan) 3: Maritime Subtropical (West coast of Africa) 4: Desert (Sahara) 5: Continental Temperate 6: Maritime Temperate, over land (UK and west coasts of US & EU) 7: Maritime Temperate, over sea',
        default: 6,
      }),
    ),
    ked: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 1,
        description: 'Knife edge diffraction for enhancing basic empirical models (Already in ITM)',
        default: 0,
      }),
    ),
    pe: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 3,
        description:
          'Propagation model subtype/environment. 1=Conservative/Urban,2=Average/Suburban,3=Optimistic/rural',
        default: 2,
      }),
    ),
    pm: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 20,
        description:
          'Propagation model. 1=Irregular Terrain Model, 2=Line of Sight (LOS), 3=Hata, 4=ECC33, 5=SUI Microwave, 6=COST231, 7=Free space path loss, 9=Ericsson9999, 10=Plane earth loss, 11=Egli.',
        default: 1,
      }),
    ),
    rel: Type.Optional(
      Type.Integer({
        minimum: 50,
        maximum: 99,
        description: 'ITM model required reliability as %',
        default: 95,
      }),
    ),
    ter: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 6,
        description:
          'Terrain code for ITM model (1). 1=Water,2=Wet ground,3=Farmland,4=Forest/Average,5=Mountain/Sand,6=City/Poor ground',
        default: 4,
      }),
    ),
  },
  { ref: 'Model' },
)

export type Model = Static<typeof ModelSchema>

export const OutputSchema = Type.Object(
  {
    ber: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 10,
        description:
          'Bit error rate. 1=0.1, 2=0.01, 3=0.001, 4=0.0001,5=0.00001,6=0.000001. >6=Lora: 7=SF7,8=SF8,9=SF9,10=SF10,11=SF11,12=SF12',
        default: 0,
      }),
    ),
    col: Type.Optional(
      Type.String({
        description:
          'Colour schema code OR filename. 1 = Cellular (5), 2=Red, 3=Green, 4=Blue, 5=Microwave(7), 7=Custom RGB, 8=Automatic by frequency, 9=Greyscale / GIS, 10=Rainbow(24), 11=Green/Blue/Red, 13=Sub noise floor (10), 14=TV broadcasting (4), 15=Red threshold, 16=Green threshold, 17=Blue threshold. RAINBOW.dBm, CUSTOMSCHEMA.dBm..',
        default: 'RAINBOW.dBm',
      }),
    ),
    mod: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 11,
        description:
          'Modulation. 1=4QAM,2=16QAM,3=64QAM,4=256QAM,5=1024QAM,6=BPSK,7=QPSK,8=8PSK,9=16PSK,10=32PSK,11=LoRa',
        default: 0,
      }),
    ),
    nf: Type.Optional(
      Type.Integer({
        minimum: -120,
        maximum: -90,
        description: 'Noise floor in dBm for use with out=4 / SNR',
        default: -114,
      }),
    ),
    out: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 4,
        description: 'Measured units. 1=dB,2=dBm,3=dBuV,4=SNR',
        default: 2,
      }),
    ),
    rad: Type.Optional(
      Type.Number({
        minimum: 0.03,
        maximum: 300,
        description: 'Radius in kilometres for output',
        default: 5,
      }),
    ),
    res: Type.Optional(
      Type.Integer({
        minimum: 2,
        maximum: 200,
        description: 'Resolution in metres for output',
        default: 10,
      }),
    ),
    units: Type.Optional(
      Type.Union([Type.Literal('metric'), Type.Literal('imperial')], {
        description: 'Distance units in either metres/kilometres (metric) or feet/miles (imperial)',
        default: 'metric',
      }),
    ),
  },
  { ref: 'Output' },
)

export type Output = Static<typeof OutputSchema>

export const PointSchema = Type.Object(
  {
    alt: Type.Optional(
      Type.Number({
        minimum: 0.1,
        maximum: 60000,
        description: 'Altitude above ground level in metres OR feet',
        default: 1,
      }),
    ),
    lat: Type.Optional(
      Type.Number({
        minimum: -89,
        maximum: 89,
        description: 'Latitude in decimal degrees',
        default: 38.916,
      }),
    ),
    lon: Type.Optional(
      Type.Number({
        minimum: -180,
        maximum: 180,
        description: 'Longitude in decimal degrees',
        default: 1.411,
      }),
    ),
  },
  { ref: 'Point' },
)

export type Point = Static<typeof PointSchema>

export const ReceiverSchema = Type.Object(
  {
    alt: Type.Optional(
      Type.Number({
        minimum: 0.1,
        maximum: 60000,
        description: 'Altitude above ground level in metres OR feet',
        default: 0.1,
      }),
    ),
    lat: Type.Optional(
      Type.Number({
        minimum: -89,
        maximum: 89,
        description: 'Latitude in decimal degrees',
        default: 0,
      }),
    ),
    lon: Type.Optional(
      Type.Number({
        minimum: -180,
        maximum: 180,
        description: 'Longitude in decimal degrees',
        default: 0,
      }),
    ),
    rxg: Type.Optional(
      Type.Number({
        minimum: -10,
        maximum: 60,
        description: 'Receiver antenna gain in dBi',
        default: 2.15,
      }),
    ),
    rxs: Type.Optional(
      Type.Number({
        minimum: -140,
        maximum: 200,
        description: "Receiver sensitivity/threshold in measured units defined by 'out' param",
        default: -90,
      }),
    ),
  },
  { ref: 'Receiver' },
)

export type Receiver = Static<typeof ReceiverSchema>

export const TransmitterSchema = Type.Object(
  {
    alt: Type.Optional(
      Type.Number({
        minimum: 0.1,
        maximum: 60000,
        description: 'Altitude above ground level in metres OR feet',
        default: 1,
      }),
    ),
    bwi: Type.Optional(
      Type.Number({
        minimum: 0.1,
        maximum: 100,
        description:
          'Bandwidth in MHz. 1MHz has a noise floor of -114dBm. 10MHz = -104dBm, 20MHz = -101dBm',
        default: 0.1,
      }),
    ),
    frq: Type.Optional(
      Type.Number({
        minimum: 1,
        maximum: 100000,
        description: 'Centre frequency in megahertz',
        default: 868,
      }),
    ),
    lat: Type.Optional(
      Type.Number({
        minimum: -89,
        maximum: 89,
        description: 'Latitude in decimal degrees',
        default: 38.916,
      }),
    ),
    lon: Type.Optional(
      Type.Number({
        minimum: -180,
        maximum: 180,
        description: 'Longitude in decimal degrees',
        default: 1.448,
      }),
    ),
    txw: Type.Optional(
      Type.Number({
        minimum: 0.001,
        maximum: 2000000,
        description: 'Transmitter power in watts before the antenna',
        default: 0.1,
      }),
    ),
  },
  { ref: 'Transmitter' },
)

export type Transmitter = Static<typeof TransmitterSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'key', type: 'apiKey' }
