import { initTRPC } from '@trpc/server'
import { audioQueryRouter } from './audio-query'
import { audioQueryFromPresetRouter } from './audio-query-from-preset'
import { accentPhrasesRouter } from './accent-phrases'
import { moraDataRouter } from './mora-data'
import { moraLengthRouter } from './mora-length'
import { moraPitchRouter } from './mora-pitch'
import { synthesisRouter } from './synthesis'
import { cancellableSynthesisRouter } from './cancellable-synthesis'
import { multiSynthesisRouter } from './multi-synthesis'
import { singFrameAudioQueryRouter } from './sing-frame-audio-query'
import { singFrameF0Router } from './sing-frame-f0'
import { singFrameVolumeRouter } from './sing-frame-volume'
import { frameSynthesisRouter } from './frame-synthesis'
import { connectWavesRouter } from './connect-waves'
import { validateKanaRouter } from './validate-kana'
import { initializeSpeakerRouter } from './initialize-speaker'
import { isInitializedSpeakerRouter } from './is-initialized-speaker'
import { supportedDevicesRouter } from './supported-devices'
import { morphableTargetsRouter } from './morphable-targets'
import { synthesisMorphingRouter } from './synthesis-morphing'
import { speakersRouter } from './speakers'
import { speakerInfoRouter } from './speaker-info'
import { singersRouter } from './singers'
import { singerInfoRouter } from './singer-info'
import { aivmModelsRouter } from './aivm-models'
import { presetsRouter } from './presets'
import { addPresetRouter } from './add-preset'
import { updatePresetRouter } from './update-preset'
import { deletePresetRouter } from './delete-preset'
import { userDictRouter } from './user-dict'
import { userDictWordRouter } from './user-dict-word'
import { importUserDictRouter } from './import-user-dict'
import { settingRouter } from './setting'
import { versionRouter } from './version'
import { coreVersionsRouter } from './core-versions'
import { engineManifestRouter } from './engine-manifest'
import { rootRouter } from './root'

const t = initTRPC.create()

export const appRouter = t.router({
  audioQuery: audioQueryRouter,
  audioQueryFromPreset: audioQueryFromPresetRouter,
  accentPhrases: accentPhrasesRouter,
  moraData: moraDataRouter,
  moraLength: moraLengthRouter,
  moraPitch: moraPitchRouter,
  synthesis: synthesisRouter,
  cancellableSynthesis: cancellableSynthesisRouter,
  multiSynthesis: multiSynthesisRouter,
  singFrameAudioQuery: singFrameAudioQueryRouter,
  singFrameF0: singFrameF0Router,
  singFrameVolume: singFrameVolumeRouter,
  frameSynthesis: frameSynthesisRouter,
  connectWaves: connectWavesRouter,
  validateKana: validateKanaRouter,
  initializeSpeaker: initializeSpeakerRouter,
  isInitializedSpeaker: isInitializedSpeakerRouter,
  supportedDevices: supportedDevicesRouter,
  morphableTargets: morphableTargetsRouter,
  synthesisMorphing: synthesisMorphingRouter,
  speakers: speakersRouter,
  speakerInfo: speakerInfoRouter,
  singers: singersRouter,
  singerInfo: singerInfoRouter,
  aivmModels: aivmModelsRouter,
  presets: presetsRouter,
  addPreset: addPresetRouter,
  updatePreset: updatePresetRouter,
  deletePreset: deletePresetRouter,
  userDict: userDictRouter,
  userDictWord: userDictWordRouter,
  importUserDict: importUserDictRouter,
  setting: settingRouter,
  version: versionRouter,
  coreVersions: coreVersionsRouter,
  engineManifest: engineManifestRouter,
  root: rootRouter,
})
