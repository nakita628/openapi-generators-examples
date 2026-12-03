import { Elysia } from 'elysia'
import { audioQuery } from './modules/audioQuery'
import { audioQueryFromPreset } from './modules/audioQueryFromPreset'
import { accentPhrases } from './modules/accentPhrases'
import { moraData } from './modules/moraData'
import { moraLength } from './modules/moraLength'
import { moraPitch } from './modules/moraPitch'
import { synthesis } from './modules/synthesis'
import { cancellableSynthesis } from './modules/cancellableSynthesis'
import { multiSynthesis } from './modules/multiSynthesis'
import { singFrameAudioQuery } from './modules/singFrameAudioQuery'
import { singFrameF0 } from './modules/singFrameF0'
import { singFrameVolume } from './modules/singFrameVolume'
import { frameSynthesis } from './modules/frameSynthesis'
import { connectWaves } from './modules/connectWaves'
import { validateKana } from './modules/validateKana'
import { initializeSpeaker } from './modules/initializeSpeaker'
import { isInitializedSpeaker } from './modules/isInitializedSpeaker'
import { supportedDevices } from './modules/supportedDevices'
import { morphableTargets } from './modules/morphableTargets'
import { synthesisMorphing } from './modules/synthesisMorphing'
import { speakers } from './modules/speakers'
import { speakerInfo } from './modules/speakerInfo'
import { singers } from './modules/singers'
import { singerInfo } from './modules/singerInfo'
import { aivmModels } from './modules/aivmModels'
import { presets } from './modules/presets'
import { addPreset } from './modules/addPreset'
import { updatePreset } from './modules/updatePreset'
import { deletePreset } from './modules/deletePreset'
import { userDict } from './modules/userDict'
import { userDictWord } from './modules/userDictWord'
import { importUserDict } from './modules/importUserDict'
import { setting } from './modules/setting'
import { version } from './modules/version'
import { coreVersions } from './modules/coreVersions'
import { engineManifest } from './modules/engineManifest'
import { root } from './modules/root'

export const app = new Elysia()
  .use(audioQuery)
  .use(audioQueryFromPreset)
  .use(accentPhrases)
  .use(moraData)
  .use(moraLength)
  .use(moraPitch)
  .use(synthesis)
  .use(cancellableSynthesis)
  .use(multiSynthesis)
  .use(singFrameAudioQuery)
  .use(singFrameF0)
  .use(singFrameVolume)
  .use(frameSynthesis)
  .use(connectWaves)
  .use(validateKana)
  .use(initializeSpeaker)
  .use(isInitializedSpeaker)
  .use(supportedDevices)
  .use(morphableTargets)
  .use(synthesisMorphing)
  .use(speakers)
  .use(speakerInfo)
  .use(singers)
  .use(singerInfo)
  .use(aivmModels)
  .use(presets)
  .use(addPreset)
  .use(updatePreset)
  .use(deletePreset)
  .use(userDict)
  .use(userDictWord)
  .use(importUserDict)
  .use(setting)
  .use(version)
  .use(coreVersions)
  .use(engineManifest)
  .use(root)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
