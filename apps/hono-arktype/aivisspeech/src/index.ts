import { Hono } from 'hono'
import {
  rootHandler,
  accentPhrasesHandler,
  addPresetHandler,
  aivmModelsHandler,
  audioQueryHandler,
  audioQueryFromPresetHandler,
  cancellableSynthesisHandler,
  connectWavesHandler,
  coreVersionsHandler,
  deletePresetHandler,
  engineManifestHandler,
  frameSynthesisHandler,
  importUserDictHandler,
  initializeSpeakerHandler,
  isInitializedSpeakerHandler,
  moraDataHandler,
  moraLengthHandler,
  moraPitchHandler,
  morphableTargetsHandler,
  multiSynthesisHandler,
  presetsHandler,
  settingHandler,
  singFrameAudioQueryHandler,
  singFrameF0Handler,
  singFrameVolumeHandler,
  singerInfoHandler,
  singersHandler,
  speakerInfoHandler,
  speakersHandler,
  supportedDevicesHandler,
  synthesisHandler,
  synthesisMorphingHandler,
  updatePresetHandler,
  userDictHandler,
  userDictWordHandler,
  validateKanaHandler,
  versionHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', accentPhrasesHandler)
  .route('/', addPresetHandler)
  .route('/', aivmModelsHandler)
  .route('/', audioQueryHandler)
  .route('/', audioQueryFromPresetHandler)
  .route('/', cancellableSynthesisHandler)
  .route('/', connectWavesHandler)
  .route('/', coreVersionsHandler)
  .route('/', deletePresetHandler)
  .route('/', engineManifestHandler)
  .route('/', frameSynthesisHandler)
  .route('/', importUserDictHandler)
  .route('/', initializeSpeakerHandler)
  .route('/', isInitializedSpeakerHandler)
  .route('/', moraDataHandler)
  .route('/', moraLengthHandler)
  .route('/', moraPitchHandler)
  .route('/', morphableTargetsHandler)
  .route('/', multiSynthesisHandler)
  .route('/', presetsHandler)
  .route('/', settingHandler)
  .route('/', singFrameAudioQueryHandler)
  .route('/', singFrameF0Handler)
  .route('/', singFrameVolumeHandler)
  .route('/', singerInfoHandler)
  .route('/', singersHandler)
  .route('/', speakerInfoHandler)
  .route('/', speakersHandler)
  .route('/', supportedDevicesHandler)
  .route('/', synthesisHandler)
  .route('/', synthesisMorphingHandler)
  .route('/', updatePresetHandler)
  .route('/', userDictHandler)
  .route('/', userDictWordHandler)
  .route('/', validateKanaHandler)
  .route('/', versionHandler)

export default app
