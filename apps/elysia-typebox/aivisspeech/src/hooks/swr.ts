import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAccentPhrasesKey() {
  return ['accent_phrases'] as const
}

export function getAddPresetKey() {
  return ['add_preset'] as const
}

export function getAivmModelsKey() {
  return ['aivm_models'] as const
}

export function getAudioQueryKey() {
  return ['audio_query'] as const
}

export function getAudioQueryFromPresetKey() {
  return ['audio_query_from_preset'] as const
}

export function getCancellableSynthesisKey() {
  return ['cancellable_synthesis'] as const
}

export function getConnectWavesKey() {
  return ['connect_waves'] as const
}

export function getCoreVersionsKey() {
  return ['core_versions'] as const
}

export function getDeletePresetKey() {
  return ['delete_preset'] as const
}

export function getEngineManifestKey() {
  return ['engine_manifest'] as const
}

export function getFrameSynthesisKey() {
  return ['frame_synthesis'] as const
}

export function getImportUserDictKey() {
  return ['import_user_dict'] as const
}

export function getInitializeSpeakerKey() {
  return ['initialize_speaker'] as const
}

export function getIsInitializedSpeakerKey() {
  return ['is_initialized_speaker'] as const
}

export function getMoraDataKey() {
  return ['mora_data'] as const
}

export function getMoraLengthKey() {
  return ['mora_length'] as const
}

export function getMoraPitchKey() {
  return ['mora_pitch'] as const
}

export function getMorphableTargetsKey() {
  return ['morphable_targets'] as const
}

export function getMultiSynthesisKey() {
  return ['multi_synthesis'] as const
}

export function getPresetsKey() {
  return ['presets'] as const
}

export function getSettingKey() {
  return ['setting'] as const
}

export function getSingFrameAudioQueryKey() {
  return ['sing_frame_audio_query'] as const
}

export function getSingFrameF0Key() {
  return ['sing_frame_f0'] as const
}

export function getSingFrameVolumeKey() {
  return ['sing_frame_volume'] as const
}

export function getSingerInfoKey() {
  return ['singer_info'] as const
}

export function getSingersKey() {
  return ['singers'] as const
}

export function getSpeakerInfoKey() {
  return ['speaker_info'] as const
}

export function getSpeakersKey() {
  return ['speakers'] as const
}

export function getSupportedDevicesKey() {
  return ['supported_devices'] as const
}

export function getSynthesisKey() {
  return ['synthesis'] as const
}

export function getSynthesisMorphingKey() {
  return ['synthesis_morphing'] as const
}

export function getUpdatePresetKey() {
  return ['update_preset'] as const
}

export function getUserDictKey() {
  return ['user_dict'] as const
}

export function getUserDictWordKey() {
  return ['user_dict_word'] as const
}

export function getValidateKanaKey() {
  return ['validate_kana'] as const
}

export function getVersionKey() {
  return ['version'] as const
}

export function getPostAudioQueryKey() {
  return ['audio_query', '/audio_query', 'POST'] as const
}

export function usePostAudioQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.audio_query.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.audio_query.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.audio_query.post>[0]
      options: Parameters<typeof client.audio_query.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAudioQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.audio_query.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.audio_query.post>[0]
        options: Parameters<typeof client.audio_query.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.audio_query.post>[0]
            options: Parameters<typeof client.audio_query.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.audio_query.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAudioQueryFromPresetKey() {
  return ['audio_query_from_preset', '/audio_query_from_preset', 'POST'] as const
}

export function usePostAudioQueryFromPreset<
  TError = Exclude<Awaited<ReturnType<typeof client.audio_query_from_preset.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.audio_query_from_preset.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.audio_query_from_preset.post>[0]
      options: Parameters<typeof client.audio_query_from_preset.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAudioQueryFromPresetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.audio_query_from_preset.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.audio_query_from_preset.post>[0]
        options: Parameters<typeof client.audio_query_from_preset.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.audio_query_from_preset.post>[0]
            options: Parameters<typeof client.audio_query_from_preset.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.audio_query_from_preset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccentPhrasesKey() {
  return ['accent_phrases', '/accent_phrases', 'POST'] as const
}

export function usePostAccentPhrases<
  TError = Exclude<Awaited<ReturnType<typeof client.accent_phrases.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.accent_phrases.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.accent_phrases.post>[0]
      options: Parameters<typeof client.accent_phrases.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccentPhrasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.accent_phrases.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.accent_phrases.post>[0]
        options: Parameters<typeof client.accent_phrases.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.accent_phrases.post>[0]
            options: Parameters<typeof client.accent_phrases.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.accent_phrases.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMoraDataKey() {
  return ['mora_data', '/mora_data', 'POST'] as const
}

export function usePostMoraData<
  TError = Exclude<Awaited<ReturnType<typeof client.mora_data.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.mora_data.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.mora_data.post>[0]
      options: Parameters<typeof client.mora_data.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMoraDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.mora_data.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.mora_data.post>[0]
        options: Parameters<typeof client.mora_data.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.mora_data.post>[0]
            options: Parameters<typeof client.mora_data.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.mora_data.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMoraLengthKey() {
  return ['mora_length', '/mora_length', 'POST'] as const
}

export function usePostMoraLength<
  TError = Exclude<Awaited<ReturnType<typeof client.mora_length.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.mora_length.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.mora_length.post>[0]
      options: Parameters<typeof client.mora_length.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMoraLengthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.mora_length.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.mora_length.post>[0]
        options: Parameters<typeof client.mora_length.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.mora_length.post>[0]
            options: Parameters<typeof client.mora_length.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.mora_length.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMoraPitchKey() {
  return ['mora_pitch', '/mora_pitch', 'POST'] as const
}

export function usePostMoraPitch<
  TError = Exclude<Awaited<ReturnType<typeof client.mora_pitch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.mora_pitch.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.mora_pitch.post>[0]
      options: Parameters<typeof client.mora_pitch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMoraPitchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.mora_pitch.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.mora_pitch.post>[0]
        options: Parameters<typeof client.mora_pitch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.mora_pitch.post>[0]
            options: Parameters<typeof client.mora_pitch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.mora_pitch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSynthesisKey() {
  return ['synthesis', '/synthesis', 'POST'] as const
}

export function usePostSynthesis<
  TError = Exclude<Awaited<ReturnType<typeof client.synthesis.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.synthesis.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.synthesis.post>[0]
      options: Parameters<typeof client.synthesis.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSynthesisKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.synthesis.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.synthesis.post>[0]
        options: Parameters<typeof client.synthesis.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.synthesis.post>[0]
            options: Parameters<typeof client.synthesis.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.synthesis.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCancellableSynthesisKey() {
  return ['cancellable_synthesis', '/cancellable_synthesis', 'POST'] as const
}

export function usePostCancellableSynthesis<
  TError = Exclude<Awaited<ReturnType<typeof client.cancellable_synthesis.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.cancellable_synthesis.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cancellable_synthesis.post>[0]
      options: Parameters<typeof client.cancellable_synthesis.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCancellableSynthesisKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.cancellable_synthesis.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cancellable_synthesis.post>[0]
        options: Parameters<typeof client.cancellable_synthesis.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cancellable_synthesis.post>[0]
            options: Parameters<typeof client.cancellable_synthesis.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cancellable_synthesis.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMultiSynthesisKey() {
  return ['multi_synthesis', '/multi_synthesis', 'POST'] as const
}

export function usePostMultiSynthesis<
  TError = Exclude<Awaited<ReturnType<typeof client.multi_synthesis.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.multi_synthesis.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.multi_synthesis.post>[0]
      options: Parameters<typeof client.multi_synthesis.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMultiSynthesisKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.multi_synthesis.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.multi_synthesis.post>[0]
        options: Parameters<typeof client.multi_synthesis.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.multi_synthesis.post>[0]
            options: Parameters<typeof client.multi_synthesis.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.multi_synthesis.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSingFrameAudioQueryKey() {
  return ['sing_frame_audio_query', '/sing_frame_audio_query', 'POST'] as const
}

export function usePostSingFrameAudioQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.sing_frame_audio_query.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sing_frame_audio_query.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sing_frame_audio_query.post>[0]
      options: Parameters<typeof client.sing_frame_audio_query.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSingFrameAudioQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sing_frame_audio_query.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sing_frame_audio_query.post>[0]
        options: Parameters<typeof client.sing_frame_audio_query.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sing_frame_audio_query.post>[0]
            options: Parameters<typeof client.sing_frame_audio_query.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sing_frame_audio_query.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSingFrameF0Key() {
  return ['sing_frame_f0', '/sing_frame_f0', 'POST'] as const
}

export function usePostSingFrameF0<
  TError = Exclude<Awaited<ReturnType<typeof client.sing_frame_f0.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sing_frame_f0.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sing_frame_f0.post>[0]
      options: Parameters<typeof client.sing_frame_f0.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSingFrameF0Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sing_frame_f0.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sing_frame_f0.post>[0]
        options: Parameters<typeof client.sing_frame_f0.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sing_frame_f0.post>[0]
            options: Parameters<typeof client.sing_frame_f0.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sing_frame_f0.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSingFrameVolumeKey() {
  return ['sing_frame_volume', '/sing_frame_volume', 'POST'] as const
}

export function usePostSingFrameVolume<
  TError = Exclude<Awaited<ReturnType<typeof client.sing_frame_volume.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sing_frame_volume.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sing_frame_volume.post>[0]
      options: Parameters<typeof client.sing_frame_volume.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSingFrameVolumeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sing_frame_volume.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sing_frame_volume.post>[0]
        options: Parameters<typeof client.sing_frame_volume.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sing_frame_volume.post>[0]
            options: Parameters<typeof client.sing_frame_volume.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sing_frame_volume.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFrameSynthesisKey() {
  return ['frame_synthesis', '/frame_synthesis', 'POST'] as const
}

export function usePostFrameSynthesis<
  TError = Exclude<Awaited<ReturnType<typeof client.frame_synthesis.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.frame_synthesis.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.frame_synthesis.post>[0]
      options: Parameters<typeof client.frame_synthesis.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFrameSynthesisKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.frame_synthesis.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.frame_synthesis.post>[0]
        options: Parameters<typeof client.frame_synthesis.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.frame_synthesis.post>[0]
            options: Parameters<typeof client.frame_synthesis.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.frame_synthesis.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConnectWavesKey() {
  return ['connect_waves', '/connect_waves', 'POST'] as const
}

export function usePostConnectWaves<
  TError = Exclude<Awaited<ReturnType<typeof client.connect_waves.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.connect_waves.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.connect_waves.post>[0]
      options?: Parameters<typeof client.connect_waves.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConnectWavesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.connect_waves.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.connect_waves.post>[0]
        options?: Parameters<typeof client.connect_waves.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.connect_waves.post>[0]
            options?: Parameters<typeof client.connect_waves.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.connect_waves.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostValidateKanaKey() {
  return ['validate_kana', '/validate_kana', 'POST'] as const
}

export function usePostValidateKana<
  TError = Exclude<Awaited<ReturnType<typeof client.validate_kana.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.validate_kana.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.validate_kana.post>[0]
      options: Parameters<typeof client.validate_kana.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostValidateKanaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.validate_kana.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.validate_kana.post>[0]
        options: Parameters<typeof client.validate_kana.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.validate_kana.post>[0]
            options: Parameters<typeof client.validate_kana.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.validate_kana.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInitializeSpeakerKey() {
  return ['initialize_speaker', '/initialize_speaker', 'POST'] as const
}

export function usePostInitializeSpeaker<
  TError = Exclude<Awaited<ReturnType<typeof client.initialize_speaker.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.initialize_speaker.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.initialize_speaker.post>[0]
      options: Parameters<typeof client.initialize_speaker.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInitializeSpeakerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.initialize_speaker.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.initialize_speaker.post>[0]
        options: Parameters<typeof client.initialize_speaker.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.initialize_speaker.post>[0]
            options: Parameters<typeof client.initialize_speaker.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.initialize_speaker.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIsInitializedSpeakerKey(
  options: Parameters<typeof client.is_initialized_speaker.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['is_initialized_speaker', '/is_initialized_speaker', keyArgs] as const
}

export function useGetIsInitializedSpeaker<
  TError = Exclude<Awaited<ReturnType<typeof client.is_initialized_speaker.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.is_initialized_speaker.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.is_initialized_speaker.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIsInitializedSpeakerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.is_initialized_speaker.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.is_initialized_speaker.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIsInitializedSpeaker<
  TError = Exclude<Awaited<ReturnType<typeof client.is_initialized_speaker.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.is_initialized_speaker.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.is_initialized_speaker.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIsInitializedSpeakerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.is_initialized_speaker.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.is_initialized_speaker.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSupportedDevicesKey(
  options?: Parameters<typeof client.supported_devices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['supported_devices', '/supported_devices', keyArgs] as const
}

export function useGetSupportedDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.supported_devices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.supported_devices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.supported_devices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSupportedDevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.supported_devices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.supported_devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSupportedDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.supported_devices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.supported_devices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.supported_devices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSupportedDevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.supported_devices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.supported_devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMorphableTargetsKey() {
  return ['morphable_targets', '/morphable_targets', 'POST'] as const
}

export function usePostMorphableTargets<
  TError = Exclude<Awaited<ReturnType<typeof client.morphable_targets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.morphable_targets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.morphable_targets.post>[0]
      options?: Parameters<typeof client.morphable_targets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMorphableTargetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.morphable_targets.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.morphable_targets.post>[0]
        options?: Parameters<typeof client.morphable_targets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.morphable_targets.post>[0]
            options?: Parameters<typeof client.morphable_targets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.morphable_targets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSynthesisMorphingKey() {
  return ['synthesis_morphing', '/synthesis_morphing', 'POST'] as const
}

export function usePostSynthesisMorphing<
  TError = Exclude<Awaited<ReturnType<typeof client.synthesis_morphing.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.synthesis_morphing.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.synthesis_morphing.post>[0]
      options: Parameters<typeof client.synthesis_morphing.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSynthesisMorphingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.synthesis_morphing.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.synthesis_morphing.post>[0]
        options: Parameters<typeof client.synthesis_morphing.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.synthesis_morphing.post>[0]
            options: Parameters<typeof client.synthesis_morphing.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.synthesis_morphing.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpeakersKey(options?: Parameters<typeof client.speakers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['speakers', '/speakers', keyArgs] as const
}

export function useGetSpeakers<
  TError = Exclude<Awaited<ReturnType<typeof client.speakers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.speakers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.speakers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpeakersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.speakers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.speakers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpeakers<
  TError = Exclude<Awaited<ReturnType<typeof client.speakers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.speakers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.speakers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpeakersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.speakers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.speakers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpeakerInfoKey(options: Parameters<typeof client.speaker_info.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['speaker_info', '/speaker_info', keyArgs] as const
}

export function useGetSpeakerInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.speaker_info.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.speaker_info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.speaker_info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpeakerInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.speaker_info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.speaker_info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpeakerInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.speaker_info.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.speaker_info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.speaker_info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpeakerInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.speaker_info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.speaker_info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSingersKey(options?: Parameters<typeof client.singers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['singers', '/singers', keyArgs] as const
}

export function useGetSingers<
  TError = Exclude<Awaited<ReturnType<typeof client.singers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.singers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.singers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSingersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.singers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.singers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSingers<
  TError = Exclude<Awaited<ReturnType<typeof client.singers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.singers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.singers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSingersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.singers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.singers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSingerInfoKey(options: Parameters<typeof client.singer_info.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['singer_info', '/singer_info', keyArgs] as const
}

export function useGetSingerInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.singer_info.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.singer_info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.singer_info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSingerInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.singer_info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.singer_info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSingerInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.singer_info.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.singer_info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.singer_info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSingerInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.singer_info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.singer_info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAivmModelsKey() {
  return ['aivm_models', '/aivm_models'] as const
}

export function useGetAivmModels<
  TError = Exclude<Awaited<ReturnType<typeof client.aivm_models.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.aivm_models.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.aivm_models.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAivmModelsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.aivm_models.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.aivm_models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAivmModels<
  TError = Exclude<Awaited<ReturnType<typeof client.aivm_models.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.aivm_models.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.aivm_models.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAivmModelsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.aivm_models.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.aivm_models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAivmModelsInstallKey() {
  return ['aivm_models', '/aivm_models/install', 'POST'] as const
}

export function usePostAivmModelsInstall<
  TError = Exclude<Awaited<ReturnType<typeof client.aivm_models.install.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.aivm_models.install.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.aivm_models.install.post>[0]
      options?: Parameters<typeof client.aivm_models.install.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAivmModelsInstallKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.aivm_models.install.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.aivm_models.install.post>[0]
        options?: Parameters<typeof client.aivm_models.install.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.aivm_models.install.post>[0]
            options?: Parameters<typeof client.aivm_models.install.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.aivm_models.install.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAivmModelsAivmModelUuidKey(params: Parameters<typeof client.aivm_models>[0]) {
  return ['aivm_models', '/aivm_models/{aivm_model_uuid}', params] as const
}

export function useGetAivmModelsAivmModelUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aivm_models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.aivm_models>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.aivm_models>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.aivm_models>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAivmModelsAivmModelUuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.aivm_models>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.aivm_models(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAivmModelsAivmModelUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aivm_models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.aivm_models>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.aivm_models>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.aivm_models>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAivmModelsAivmModelUuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.aivm_models>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.aivm_models(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAivmModelsAivmModelUuidLoadKey() {
  return ['aivm_models', '/aivm_models/{aivm_model_uuid}/load', 'POST'] as const
}

export function usePostAivmModelsAivmModelUuidLoad<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aivm_models>['load']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.aivm_models>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.aivm_models>['load']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.aivm_models>['load']['post']>[0]
        options?: Parameters<ReturnType<typeof client.aivm_models>['load']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAivmModelsAivmModelUuidLoadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.aivm_models>['load']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.aivm_models>['load']['post']>[0]
        options?: Parameters<ReturnType<typeof client.aivm_models>['load']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.aivm_models>['load']['post']>[0]
            options?: Parameters<ReturnType<typeof client.aivm_models>['load']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.aivm_models(params).load.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAivmModelsAivmModelUuidUnloadKey() {
  return ['aivm_models', '/aivm_models/{aivm_model_uuid}/unload', 'POST'] as const
}

export function usePostAivmModelsAivmModelUuidUnload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aivm_models>['unload']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.aivm_models>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.aivm_models>['unload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.aivm_models>['unload']['post']>[0]
        options?: Parameters<ReturnType<typeof client.aivm_models>['unload']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAivmModelsAivmModelUuidUnloadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.aivm_models>['unload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.aivm_models>['unload']['post']>[0]
        options?: Parameters<ReturnType<typeof client.aivm_models>['unload']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.aivm_models>['unload']['post']>[0]
            options?: Parameters<ReturnType<typeof client.aivm_models>['unload']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.aivm_models(params).unload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAivmModelsAivmModelUuidUpdateKey() {
  return ['aivm_models', '/aivm_models/{aivm_model_uuid}/update', 'POST'] as const
}

export function usePostAivmModelsAivmModelUuidUpdate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aivm_models>['update']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.aivm_models>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.aivm_models>['update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.aivm_models>['update']['post']>[0]
        options?: Parameters<ReturnType<typeof client.aivm_models>['update']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAivmModelsAivmModelUuidUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.aivm_models>['update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.aivm_models>['update']['post']>[0]
        options?: Parameters<ReturnType<typeof client.aivm_models>['update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.aivm_models>['update']['post']>[0]
            options?: Parameters<ReturnType<typeof client.aivm_models>['update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.aivm_models(params).update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAivmModelsAivmModelUuidUninstallKey() {
  return ['aivm_models', '/aivm_models/{aivm_model_uuid}/uninstall', 'DELETE'] as const
}

export function useDeleteAivmModelsAivmModelUuidUninstall<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aivm_models>['uninstall']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.aivm_models>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.aivm_models>['uninstall']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.aivm_models>['uninstall']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.aivm_models>['uninstall']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAivmModelsAivmModelUuidUninstallKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.aivm_models>['uninstall']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.aivm_models>['uninstall']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.aivm_models>['uninstall']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.aivm_models>['uninstall']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.aivm_models>['uninstall']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .aivm_models(params)
          .uninstall.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPresetsKey() {
  return ['presets', '/presets'] as const
}

export function useGetPresets<
  TError = Exclude<Awaited<ReturnType<typeof client.presets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.presets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.presets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPresetsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.presets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.presets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPresets<
  TError = Exclude<Awaited<ReturnType<typeof client.presets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.presets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.presets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPresetsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.presets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.presets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAddPresetKey() {
  return ['add_preset', '/add_preset', 'POST'] as const
}

export function usePostAddPreset<
  TError = Exclude<Awaited<ReturnType<typeof client.add_preset.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.add_preset.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.add_preset.post>[0]
      options?: Parameters<typeof client.add_preset.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAddPresetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.add_preset.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.add_preset.post>[0]
        options?: Parameters<typeof client.add_preset.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.add_preset.post>[0]
            options?: Parameters<typeof client.add_preset.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.add_preset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdatePresetKey() {
  return ['update_preset', '/update_preset', 'POST'] as const
}

export function usePostUpdatePreset<
  TError = Exclude<Awaited<ReturnType<typeof client.update_preset.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.update_preset.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.update_preset.post>[0]
      options?: Parameters<typeof client.update_preset.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdatePresetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.update_preset.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.update_preset.post>[0]
        options?: Parameters<typeof client.update_preset.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.update_preset.post>[0]
            options?: Parameters<typeof client.update_preset.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.update_preset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeletePresetKey() {
  return ['delete_preset', '/delete_preset', 'POST'] as const
}

export function usePostDeletePreset<
  TError = Exclude<Awaited<ReturnType<typeof client.delete_preset.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.delete_preset.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.delete_preset.post>[0]
      options: Parameters<typeof client.delete_preset.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeletePresetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.delete_preset.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.delete_preset.post>[0]
        options: Parameters<typeof client.delete_preset.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.delete_preset.post>[0]
            options: Parameters<typeof client.delete_preset.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.delete_preset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserDictKey(options?: Parameters<typeof client.user_dict.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_dict', '/user_dict', keyArgs] as const
}

export function useGetUserDict<
  TError = Exclude<Awaited<ReturnType<typeof client.user_dict.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user_dict.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user_dict.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserDictKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.user_dict.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_dict.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserDict<
  TError = Exclude<Awaited<ReturnType<typeof client.user_dict.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user_dict.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user_dict.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserDictKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.user_dict.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_dict.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUserDictWordKey() {
  return ['user_dict_word', '/user_dict_word', 'POST'] as const
}

export function usePostUserDictWord<
  TError = Exclude<Awaited<ReturnType<typeof client.user_dict_word.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user_dict_word.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.user_dict_word.post>[0]
      options: Parameters<typeof client.user_dict_word.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserDictWordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.user_dict_word.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.user_dict_word.post>[0]
        options: Parameters<typeof client.user_dict_word.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.user_dict_word.post>[0]
            options: Parameters<typeof client.user_dict_word.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user_dict_word.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutUserDictWordWordUuidKey() {
  return ['user_dict_word', '/user_dict_word/{word_uuid}', 'PUT'] as const
}

export function usePutUserDictWordWordUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_dict_word>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_dict_word>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_dict_word>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user_dict_word>['put']>[0]
        options: Parameters<ReturnType<typeof client.user_dict_word>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserDictWordWordUuidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_dict_word>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user_dict_word>['put']>[0]
        options: Parameters<ReturnType<typeof client.user_dict_word>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.user_dict_word>['put']>[0]
            options: Parameters<ReturnType<typeof client.user_dict_word>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.user_dict_word(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUserDictWordWordUuidKey() {
  return ['user_dict_word', '/user_dict_word/{word_uuid}', 'DELETE'] as const
}

export function useDeleteUserDictWordWordUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_dict_word>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_dict_word>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_dict_word>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user_dict_word>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.user_dict_word>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUserDictWordWordUuidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_dict_word>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user_dict_word>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.user_dict_word>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.user_dict_word>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.user_dict_word>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.user_dict_word(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostImportUserDictKey() {
  return ['import_user_dict', '/import_user_dict', 'POST'] as const
}

export function usePostImportUserDict<
  TError = Exclude<Awaited<ReturnType<typeof client.import_user_dict.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.import_user_dict.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.import_user_dict.post>[0]
      options: Parameters<typeof client.import_user_dict.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostImportUserDictKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.import_user_dict.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.import_user_dict.post>[0]
        options: Parameters<typeof client.import_user_dict.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.import_user_dict.post>[0]
            options: Parameters<typeof client.import_user_dict.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.import_user_dict.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSettingKey() {
  return ['setting', '/setting'] as const
}

export function useGetSetting<
  TError = Exclude<Awaited<ReturnType<typeof client.setting.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.setting.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setting.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSettingKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.setting.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setting.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetting<
  TError = Exclude<Awaited<ReturnType<typeof client.setting.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.setting.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setting.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSettingKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.setting.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setting.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSettingKey() {
  return ['setting', '/setting', 'POST'] as const
}

export function usePostSetting<
  TError = Exclude<Awaited<ReturnType<typeof client.setting.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.setting.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setting.post>[0]
      options?: Parameters<typeof client.setting.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSettingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.setting.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setting.post>[0]
        options?: Parameters<typeof client.setting.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setting.post>[0]
            options?: Parameters<typeof client.setting.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setting.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVersionKey() {
  return ['version', '/version'] as const
}

export function useGetVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetVersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetVersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCoreVersionsKey() {
  return ['core_versions', '/core_versions'] as const
}

export function useGetCoreVersions<
  TError = Exclude<Awaited<ReturnType<typeof client.core_versions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.core_versions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.core_versions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCoreVersionsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.core_versions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.core_versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCoreVersions<
  TError = Exclude<Awaited<ReturnType<typeof client.core_versions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.core_versions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.core_versions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCoreVersionsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.core_versions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.core_versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEngineManifestKey() {
  return ['engine_manifest', '/engine_manifest'] as const
}

export function useGetEngineManifest<
  TError = Exclude<Awaited<ReturnType<typeof client.engine_manifest.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.engine_manifest.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.engine_manifest.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEngineManifestKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.engine_manifest.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.engine_manifest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEngineManifest<
  TError = Exclude<Awaited<ReturnType<typeof client.engine_manifest.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.engine_manifest.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.engine_manifest.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEngineManifestKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.engine_manifest.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.engine_manifest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIndexKey() {
  return ['', '/'] as const
}

export function useGetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'], TError>(
      swrKey,
      async () => {
        const { data, error } = await client.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
