import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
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

export function getPostAudioQueryMutationKey() {
  return ['audio_query', '/audio_query', 'POST'] as const
}

export function getPostAudioQueryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.audio_query.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.audio_query.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.audio_query.post>[0]
      options: Parameters<typeof client.audio_query.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAudioQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.audio_query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAudioQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.audio_query.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.audio_query.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.audio_query.post>[0]
          options: Parameters<typeof client.audio_query.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAudioQueryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAudioQueryFromPresetMutationKey() {
  return ['audio_query_from_preset', '/audio_query_from_preset', 'POST'] as const
}

export function getPostAudioQueryFromPresetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.audio_query_from_preset.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.audio_query_from_preset.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.audio_query_from_preset.post>[0]
      options: Parameters<typeof client.audio_query_from_preset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAudioQueryFromPresetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.audio_query_from_preset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAudioQueryFromPreset<
  TError = Exclude<Awaited<ReturnType<typeof client.audio_query_from_preset.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.audio_query_from_preset.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.audio_query_from_preset.post>[0]
          options: Parameters<typeof client.audio_query_from_preset.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAudioQueryFromPresetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccentPhrasesMutationKey() {
  return ['accent_phrases', '/accent_phrases', 'POST'] as const
}

export function getPostAccentPhrasesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accent_phrases.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accent_phrases.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.accent_phrases.post>[0]
      options: Parameters<typeof client.accent_phrases.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccentPhrasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accent_phrases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccentPhrases<
  TError = Exclude<Awaited<ReturnType<typeof client.accent_phrases.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.accent_phrases.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.accent_phrases.post>[0]
          options: Parameters<typeof client.accent_phrases.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccentPhrasesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMoraDataMutationKey() {
  return ['mora_data', '/mora_data', 'POST'] as const
}

export function getPostMoraDataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mora_data.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mora_data.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mora_data.post>[0]
      options: Parameters<typeof client.mora_data.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMoraDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mora_data.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMoraData<
  TError = Exclude<Awaited<ReturnType<typeof client.mora_data.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.mora_data.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.mora_data.post>[0]
          options: Parameters<typeof client.mora_data.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMoraDataMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMoraLengthMutationKey() {
  return ['mora_length', '/mora_length', 'POST'] as const
}

export function getPostMoraLengthMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mora_length.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mora_length.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mora_length.post>[0]
      options: Parameters<typeof client.mora_length.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMoraLengthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mora_length.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMoraLength<
  TError = Exclude<Awaited<ReturnType<typeof client.mora_length.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.mora_length.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.mora_length.post>[0]
          options: Parameters<typeof client.mora_length.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMoraLengthMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMoraPitchMutationKey() {
  return ['mora_pitch', '/mora_pitch', 'POST'] as const
}

export function getPostMoraPitchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mora_pitch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mora_pitch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mora_pitch.post>[0]
      options: Parameters<typeof client.mora_pitch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMoraPitchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mora_pitch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMoraPitch<
  TError = Exclude<Awaited<ReturnType<typeof client.mora_pitch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.mora_pitch.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.mora_pitch.post>[0]
          options: Parameters<typeof client.mora_pitch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMoraPitchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSynthesisMutationKey() {
  return ['synthesis', '/synthesis', 'POST'] as const
}

export function getPostSynthesisMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.synthesis.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.synthesis.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.synthesis.post>[0]
      options: Parameters<typeof client.synthesis.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSynthesisMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.synthesis.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSynthesis<
  TError = Exclude<Awaited<ReturnType<typeof client.synthesis.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.synthesis.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.synthesis.post>[0]
          options: Parameters<typeof client.synthesis.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSynthesisMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCancellableSynthesisMutationKey() {
  return ['cancellable_synthesis', '/cancellable_synthesis', 'POST'] as const
}

export function getPostCancellableSynthesisMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cancellable_synthesis.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cancellable_synthesis.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cancellable_synthesis.post>[0]
      options: Parameters<typeof client.cancellable_synthesis.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCancellableSynthesisMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cancellable_synthesis.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCancellableSynthesis<
  TError = Exclude<Awaited<ReturnType<typeof client.cancellable_synthesis.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.cancellable_synthesis.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.cancellable_synthesis.post>[0]
          options: Parameters<typeof client.cancellable_synthesis.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCancellableSynthesisMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMultiSynthesisMutationKey() {
  return ['multi_synthesis', '/multi_synthesis', 'POST'] as const
}

export function getPostMultiSynthesisMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.multi_synthesis.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.multi_synthesis.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.multi_synthesis.post>[0]
      options: Parameters<typeof client.multi_synthesis.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMultiSynthesisMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.multi_synthesis.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMultiSynthesis<
  TError = Exclude<Awaited<ReturnType<typeof client.multi_synthesis.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.multi_synthesis.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.multi_synthesis.post>[0]
          options: Parameters<typeof client.multi_synthesis.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMultiSynthesisMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSingFrameAudioQueryMutationKey() {
  return ['sing_frame_audio_query', '/sing_frame_audio_query', 'POST'] as const
}

export function getPostSingFrameAudioQueryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sing_frame_audio_query.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sing_frame_audio_query.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.sing_frame_audio_query.post>[0]
      options: Parameters<typeof client.sing_frame_audio_query.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSingFrameAudioQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sing_frame_audio_query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSingFrameAudioQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.sing_frame_audio_query.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sing_frame_audio_query.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.sing_frame_audio_query.post>[0]
          options: Parameters<typeof client.sing_frame_audio_query.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSingFrameAudioQueryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSingFrameF0MutationKey() {
  return ['sing_frame_f0', '/sing_frame_f0', 'POST'] as const
}

export function getPostSingFrameF0MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sing_frame_f0.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sing_frame_f0.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sing_frame_f0.post>[0]
      options: Parameters<typeof client.sing_frame_f0.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSingFrameF0MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sing_frame_f0.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSingFrameF0<
  TError = Exclude<Awaited<ReturnType<typeof client.sing_frame_f0.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sing_frame_f0.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sing_frame_f0.post>[0]
          options: Parameters<typeof client.sing_frame_f0.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSingFrameF0MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSingFrameVolumeMutationKey() {
  return ['sing_frame_volume', '/sing_frame_volume', 'POST'] as const
}

export function getPostSingFrameVolumeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sing_frame_volume.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sing_frame_volume.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sing_frame_volume.post>[0]
      options: Parameters<typeof client.sing_frame_volume.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSingFrameVolumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sing_frame_volume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSingFrameVolume<
  TError = Exclude<Awaited<ReturnType<typeof client.sing_frame_volume.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sing_frame_volume.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sing_frame_volume.post>[0]
          options: Parameters<typeof client.sing_frame_volume.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSingFrameVolumeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFrameSynthesisMutationKey() {
  return ['frame_synthesis', '/frame_synthesis', 'POST'] as const
}

export function getPostFrameSynthesisMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.frame_synthesis.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.frame_synthesis.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.frame_synthesis.post>[0]
      options: Parameters<typeof client.frame_synthesis.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFrameSynthesisMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.frame_synthesis.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFrameSynthesis<
  TError = Exclude<Awaited<ReturnType<typeof client.frame_synthesis.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.frame_synthesis.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.frame_synthesis.post>[0]
          options: Parameters<typeof client.frame_synthesis.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFrameSynthesisMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConnectWavesMutationKey() {
  return ['connect_waves', '/connect_waves', 'POST'] as const
}

export function getPostConnectWavesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.connect_waves.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.connect_waves.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.connect_waves.post>[0]
      options?: Parameters<typeof client.connect_waves.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnectWavesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connect_waves.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConnectWaves<
  TError = Exclude<Awaited<ReturnType<typeof client.connect_waves.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.connect_waves.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.connect_waves.post>[0]
          options?: Parameters<typeof client.connect_waves.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConnectWavesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostValidateKanaMutationKey() {
  return ['validate_kana', '/validate_kana', 'POST'] as const
}

export function getPostValidateKanaMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.validate_kana.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.validate_kana.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.validate_kana.post>[0]
      options: Parameters<typeof client.validate_kana.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostValidateKanaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.validate_kana.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostValidateKana<
  TError = Exclude<Awaited<ReturnType<typeof client.validate_kana.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.validate_kana.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.validate_kana.post>[0]
          options: Parameters<typeof client.validate_kana.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostValidateKanaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInitializeSpeakerMutationKey() {
  return ['initialize_speaker', '/initialize_speaker', 'POST'] as const
}

export function getPostInitializeSpeakerMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.initialize_speaker.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.initialize_speaker.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.initialize_speaker.post>[0]
      options: Parameters<typeof client.initialize_speaker.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInitializeSpeakerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.initialize_speaker.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInitializeSpeaker<
  TError = Exclude<Awaited<ReturnType<typeof client.initialize_speaker.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.initialize_speaker.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.initialize_speaker.post>[0]
          options: Parameters<typeof client.initialize_speaker.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInitializeSpeakerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIsInitializedSpeakerQueryKey(
  options: Parameters<typeof client.is_initialized_speaker.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['is_initialized_speaker', '/is_initialized_speaker', keyArgs] as const
}

export function getIsInitializedSpeakerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.is_initialized_speaker.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.is_initialized_speaker.get>>['error'], null>,
>(options: Parameters<typeof client.is_initialized_speaker.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.is_initialized_speaker.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIsInitializedSpeakerQueryKey>
  >({
    queryKey: getIsInitializedSpeakerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.is_initialized_speaker.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIsInitializedSpeaker<
  TData = Extract<
    Awaited<ReturnType<typeof client.is_initialized_speaker.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.is_initialized_speaker.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.is_initialized_speaker.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIsInitializedSpeakerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.is_initialized_speaker.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getIsInitializedSpeakerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIsInitializedSpeaker<
  TData = Extract<
    Awaited<ReturnType<typeof client.is_initialized_speaker.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.is_initialized_speaker.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.is_initialized_speaker.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIsInitializedSpeakerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.is_initialized_speaker.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getIsInitializedSpeakerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSupportedDevicesQueryKey(
  options?: Parameters<typeof client.supported_devices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['supported_devices', '/supported_devices', keyArgs] as const
}

export function getSupportedDevicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.supported_devices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.supported_devices.get>>['error'], null>,
>(options?: Parameters<typeof client.supported_devices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.supported_devices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSupportedDevicesQueryKey>
  >({
    queryKey: getSupportedDevicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.supported_devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSupportedDevices<
  TData = Extract<
    Awaited<ReturnType<typeof client.supported_devices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.supported_devices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.supported_devices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSupportedDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.supported_devices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSupportedDevicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSupportedDevices<
  TData = Extract<
    Awaited<ReturnType<typeof client.supported_devices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.supported_devices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.supported_devices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSupportedDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.supported_devices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSupportedDevicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMorphableTargetsMutationKey() {
  return ['morphable_targets', '/morphable_targets', 'POST'] as const
}

export function getPostMorphableTargetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.morphable_targets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.morphable_targets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.morphable_targets.post>[0]
      options?: Parameters<typeof client.morphable_targets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMorphableTargetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.morphable_targets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMorphableTargets<
  TError = Exclude<Awaited<ReturnType<typeof client.morphable_targets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.morphable_targets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.morphable_targets.post>[0]
          options?: Parameters<typeof client.morphable_targets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMorphableTargetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSynthesisMorphingMutationKey() {
  return ['synthesis_morphing', '/synthesis_morphing', 'POST'] as const
}

export function getPostSynthesisMorphingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.synthesis_morphing.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.synthesis_morphing.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.synthesis_morphing.post>[0]
      options: Parameters<typeof client.synthesis_morphing.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSynthesisMorphingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.synthesis_morphing.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSynthesisMorphing<
  TError = Exclude<Awaited<ReturnType<typeof client.synthesis_morphing.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.synthesis_morphing.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.synthesis_morphing.post>[0]
          options: Parameters<typeof client.synthesis_morphing.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSynthesisMorphingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpeakersQueryKey(options?: Parameters<typeof client.speakers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['speakers', '/speakers', keyArgs] as const
}

export function getSpeakersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.speakers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.speakers.get>>['error'], null>,
>(options?: Parameters<typeof client.speakers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.speakers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSpeakersQueryKey>
  >({
    queryKey: getSpeakersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.speakers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSpeakers<
  TData = Extract<Awaited<ReturnType<typeof client.speakers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.speakers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.speakers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSpeakersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.speakers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSpeakersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSpeakers<
  TData = Extract<Awaited<ReturnType<typeof client.speakers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.speakers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.speakers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSpeakersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.speakers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSpeakersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSpeakerInfoQueryKey(options: Parameters<typeof client.speaker_info.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['speaker_info', '/speaker_info', keyArgs] as const
}

export function getSpeakerInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.speaker_info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.speaker_info.get>>['error'], null>,
>(options: Parameters<typeof client.speaker_info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.speaker_info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSpeakerInfoQueryKey>
  >({
    queryKey: getSpeakerInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.speaker_info.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSpeakerInfo<
  TData = Extract<Awaited<ReturnType<typeof client.speaker_info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.speaker_info.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.speaker_info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSpeakerInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.speaker_info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSpeakerInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSpeakerInfo<
  TData = Extract<Awaited<ReturnType<typeof client.speaker_info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.speaker_info.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.speaker_info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSpeakerInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.speaker_info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSpeakerInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSingersQueryKey(options?: Parameters<typeof client.singers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['singers', '/singers', keyArgs] as const
}

export function getSingersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.singers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.singers.get>>['error'], null>,
>(options?: Parameters<typeof client.singers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.singers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSingersQueryKey>
  >({
    queryKey: getSingersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.singers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSingers<
  TData = Extract<Awaited<ReturnType<typeof client.singers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.singers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.singers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSingersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.singers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSingersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSingers<
  TData = Extract<Awaited<ReturnType<typeof client.singers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.singers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.singers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSingersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.singers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSingersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSingerInfoQueryKey(options: Parameters<typeof client.singer_info.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['singer_info', '/singer_info', keyArgs] as const
}

export function getSingerInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.singer_info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.singer_info.get>>['error'], null>,
>(options: Parameters<typeof client.singer_info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.singer_info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSingerInfoQueryKey>
  >({
    queryKey: getSingerInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.singer_info.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSingerInfo<
  TData = Extract<Awaited<ReturnType<typeof client.singer_info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.singer_info.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.singer_info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSingerInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.singer_info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSingerInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSingerInfo<
  TData = Extract<Awaited<ReturnType<typeof client.singer_info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.singer_info.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.singer_info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSingerInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.singer_info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSingerInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAivmModelsQueryKey() {
  return ['aivm_models', '/aivm_models'] as const
}

export function getAivmModelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.aivm_models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aivm_models.get>>['error'], null>,
>(options?: Parameters<typeof client.aivm_models.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.aivm_models.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAivmModelsQueryKey>
  >({
    queryKey: getAivmModelsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.aivm_models.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAivmModels<
  TData = Extract<Awaited<ReturnType<typeof client.aivm_models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aivm_models.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.aivm_models.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAivmModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.aivm_models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAivmModelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAivmModels<
  TData = Extract<Awaited<ReturnType<typeof client.aivm_models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aivm_models.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.aivm_models.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAivmModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.aivm_models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAivmModelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAivmModelsInstallMutationKey() {
  return ['aivm_models', '/aivm_models/install', 'POST'] as const
}

export function getPostAivmModelsInstallMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.aivm_models.install.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.aivm_models.install.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.aivm_models.install.post>[0]
      options?: Parameters<typeof client.aivm_models.install.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAivmModelsInstallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.aivm_models.install.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAivmModelsInstall<
  TError = Exclude<Awaited<ReturnType<typeof client.aivm_models.install.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.aivm_models.install.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.aivm_models.install.post>[0]
          options?: Parameters<typeof client.aivm_models.install.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAivmModelsInstallMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAivmModelsAivmModelUuidQueryKey(
  params: Parameters<typeof client.aivm_models>[0],
) {
  return ['aivm_models', '/aivm_models/{aivm_model_uuid}', params] as const
}

export function getAivmModelsAivmModelUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.aivm_models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aivm_models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.aivm_models>[0],
  options?: Parameters<ReturnType<typeof client.aivm_models>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.aivm_models>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAivmModelsAivmModelUuidQueryKey>
  >({
    queryKey: getAivmModelsAivmModelUuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .aivm_models(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAivmModelsAivmModelUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.aivm_models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aivm_models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.aivm_models>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.aivm_models>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAivmModelsAivmModelUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.aivm_models>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAivmModelsAivmModelUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAivmModelsAivmModelUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.aivm_models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aivm_models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.aivm_models>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.aivm_models>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAivmModelsAivmModelUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.aivm_models>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAivmModelsAivmModelUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAivmModelsAivmModelUuidLoadMutationKey() {
  return ['aivm_models', '/aivm_models/{aivm_model_uuid}/load', 'POST'] as const
}

export function getPostAivmModelsAivmModelUuidLoadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aivm_models>['load']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.aivm_models>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.aivm_models>['load']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.aivm_models>['load']['post']>[0]
      options?: Parameters<ReturnType<typeof client.aivm_models>['load']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAivmModelsAivmModelUuidLoadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.aivm_models(params).load.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAivmModelsAivmModelUuidLoad<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aivm_models>['load']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.aivm_models>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.aivm_models>['load']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.aivm_models>['load']['post']>[0]
          options?: Parameters<ReturnType<typeof client.aivm_models>['load']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAivmModelsAivmModelUuidLoadMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAivmModelsAivmModelUuidUnloadMutationKey() {
  return ['aivm_models', '/aivm_models/{aivm_model_uuid}/unload', 'POST'] as const
}

export function getPostAivmModelsAivmModelUuidUnloadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aivm_models>['unload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.aivm_models>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.aivm_models>['unload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.aivm_models>['unload']['post']>[0]
      options?: Parameters<ReturnType<typeof client.aivm_models>['unload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAivmModelsAivmModelUuidUnloadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.aivm_models(params).unload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAivmModelsAivmModelUuidUnload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aivm_models>['unload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.aivm_models>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.aivm_models>['unload']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.aivm_models>['unload']['post']>[0]
          options?: Parameters<ReturnType<typeof client.aivm_models>['unload']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAivmModelsAivmModelUuidUnloadMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAivmModelsAivmModelUuidUpdateMutationKey() {
  return ['aivm_models', '/aivm_models/{aivm_model_uuid}/update', 'POST'] as const
}

export function getPostAivmModelsAivmModelUuidUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aivm_models>['update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.aivm_models>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.aivm_models>['update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.aivm_models>['update']['post']>[0]
      options?: Parameters<ReturnType<typeof client.aivm_models>['update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAivmModelsAivmModelUuidUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.aivm_models(params).update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAivmModelsAivmModelUuidUpdate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aivm_models>['update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.aivm_models>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.aivm_models>['update']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.aivm_models>['update']['post']>[0]
          options?: Parameters<ReturnType<typeof client.aivm_models>['update']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAivmModelsAivmModelUuidUpdateMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAivmModelsAivmModelUuidUninstallMutationKey() {
  return ['aivm_models', '/aivm_models/{aivm_model_uuid}/uninstall', 'DELETE'] as const
}

export function getDeleteAivmModelsAivmModelUuidUninstallMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aivm_models>['uninstall']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.aivm_models>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.aivm_models>['uninstall']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.aivm_models>['uninstall']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.aivm_models>['uninstall']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAivmModelsAivmModelUuidUninstallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.aivm_models(params).uninstall.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAivmModelsAivmModelUuidUninstall<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aivm_models>['uninstall']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.aivm_models>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.aivm_models>['uninstall']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.aivm_models>['uninstall']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.aivm_models>['uninstall']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAivmModelsAivmModelUuidUninstallMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPresetsQueryKey() {
  return ['presets', '/presets'] as const
}

export function getPresetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.presets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.presets.get>>['error'], null>,
>(options?: Parameters<typeof client.presets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.presets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPresetsQueryKey>
  >({
    queryKey: getPresetsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.presets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePresets<
  TData = Extract<Awaited<ReturnType<typeof client.presets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.presets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.presets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPresetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.presets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPresetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePresets<
  TData = Extract<Awaited<ReturnType<typeof client.presets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.presets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.presets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPresetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.presets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPresetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAddPresetMutationKey() {
  return ['add_preset', '/add_preset', 'POST'] as const
}

export function getPostAddPresetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.add_preset.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.add_preset.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.add_preset.post>[0]
      options?: Parameters<typeof client.add_preset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAddPresetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.add_preset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAddPreset<
  TError = Exclude<Awaited<ReturnType<typeof client.add_preset.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.add_preset.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.add_preset.post>[0]
          options?: Parameters<typeof client.add_preset.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAddPresetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUpdatePresetMutationKey() {
  return ['update_preset', '/update_preset', 'POST'] as const
}

export function getPostUpdatePresetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.update_preset.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.update_preset.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.update_preset.post>[0]
      options?: Parameters<typeof client.update_preset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdatePresetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.update_preset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUpdatePreset<
  TError = Exclude<Awaited<ReturnType<typeof client.update_preset.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.update_preset.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.update_preset.post>[0]
          options?: Parameters<typeof client.update_preset.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUpdatePresetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDeletePresetMutationKey() {
  return ['delete_preset', '/delete_preset', 'POST'] as const
}

export function getPostDeletePresetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.delete_preset.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.delete_preset.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.delete_preset.post>[0]
      options: Parameters<typeof client.delete_preset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeletePresetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.delete_preset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeletePreset<
  TError = Exclude<Awaited<ReturnType<typeof client.delete_preset.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.delete_preset.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.delete_preset.post>[0]
          options: Parameters<typeof client.delete_preset.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeletePresetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUserDictQueryKey(options?: Parameters<typeof client.user_dict.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_dict', '/user_dict', keyArgs] as const
}

export function getUserDictQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user_dict.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_dict.get>>['error'], null>,
>(options?: Parameters<typeof client.user_dict.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user_dict.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserDictQueryKey>
  >({
    queryKey: getUserDictQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user_dict.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserDict<
  TData = Extract<Awaited<ReturnType<typeof client.user_dict.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_dict.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user_dict.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserDictQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user_dict.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserDictQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserDict<
  TData = Extract<Awaited<ReturnType<typeof client.user_dict.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_dict.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user_dict.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserDictQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user_dict.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserDictQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUserDictWordMutationKey() {
  return ['user_dict_word', '/user_dict_word', 'POST'] as const
}

export function getPostUserDictWordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user_dict_word.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user_dict_word.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.user_dict_word.post>[0]
      options: Parameters<typeof client.user_dict_word.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserDictWordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user_dict_word.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserDictWord<
  TError = Exclude<Awaited<ReturnType<typeof client.user_dict_word.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.user_dict_word.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.user_dict_word.post>[0]
          options: Parameters<typeof client.user_dict_word.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserDictWordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutUserDictWordWordUuidMutationKey() {
  return ['user_dict_word', '/user_dict_word/{word_uuid}', 'PUT'] as const
}

export function getPutUserDictWordWordUuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_dict_word>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.user_dict_word>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user_dict_word>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.user_dict_word>['put']>[0]
      options: Parameters<ReturnType<typeof client.user_dict_word>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserDictWordWordUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user_dict_word(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserDictWordWordUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_dict_word>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.user_dict_word>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user_dict_word>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.user_dict_word>['put']>[0]
          options: Parameters<ReturnType<typeof client.user_dict_word>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUserDictWordWordUuidMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUserDictWordWordUuidMutationKey() {
  return ['user_dict_word', '/user_dict_word/{word_uuid}', 'DELETE'] as const
}

export function getDeleteUserDictWordWordUuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_dict_word>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.user_dict_word>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user_dict_word>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.user_dict_word>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.user_dict_word>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserDictWordWordUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user_dict_word(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserDictWordWordUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_dict_word>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.user_dict_word>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user_dict_word>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.user_dict_word>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.user_dict_word>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUserDictWordWordUuidMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostImportUserDictMutationKey() {
  return ['import_user_dict', '/import_user_dict', 'POST'] as const
}

export function getPostImportUserDictMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.import_user_dict.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.import_user_dict.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.import_user_dict.post>[0]
      options: Parameters<typeof client.import_user_dict.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImportUserDictMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.import_user_dict.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostImportUserDict<
  TError = Exclude<Awaited<ReturnType<typeof client.import_user_dict.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.import_user_dict.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.import_user_dict.post>[0]
          options: Parameters<typeof client.import_user_dict.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostImportUserDictMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSettingQueryKey() {
  return ['setting', '/setting'] as const
}

export function getSettingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.setting.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.setting.get>>['error'], null>,
>(options?: Parameters<typeof client.setting.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.setting.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingQueryKey>
  >({
    queryKey: getSettingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.setting.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSetting<
  TData = Extract<Awaited<ReturnType<typeof client.setting.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.setting.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.setting.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.setting.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSetting<
  TData = Extract<Awaited<ReturnType<typeof client.setting.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.setting.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.setting.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.setting.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSettingMutationKey() {
  return ['setting', '/setting', 'POST'] as const
}

export function getPostSettingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setting.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.setting.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.setting.post>[0]
      options?: Parameters<typeof client.setting.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setting.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetting<
  TError = Exclude<Awaited<ReturnType<typeof client.setting.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.setting.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.setting.post>[0]
          options?: Parameters<typeof client.setting.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVersionQueryKey() {
  return ['version', '/version'] as const
}

export function getVersionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(options?: Parameters<typeof client.version.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVersionQueryKey>
  >({
    queryKey: getVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersion<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVersion<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCoreVersionsQueryKey() {
  return ['core_versions', '/core_versions'] as const
}

export function getCoreVersionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.core_versions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.core_versions.get>>['error'], null>,
>(options?: Parameters<typeof client.core_versions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.core_versions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCoreVersionsQueryKey>
  >({
    queryKey: getCoreVersionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.core_versions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCoreVersions<
  TData = Extract<Awaited<ReturnType<typeof client.core_versions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.core_versions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.core_versions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCoreVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.core_versions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCoreVersionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCoreVersions<
  TData = Extract<Awaited<ReturnType<typeof client.core_versions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.core_versions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.core_versions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCoreVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.core_versions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCoreVersionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEngineManifestQueryKey() {
  return ['engine_manifest', '/engine_manifest'] as const
}

export function getEngineManifestQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.engine_manifest.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.engine_manifest.get>>['error'], null>,
>(options?: Parameters<typeof client.engine_manifest.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.engine_manifest.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEngineManifestQueryKey>
  >({
    queryKey: getEngineManifestQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.engine_manifest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEngineManifest<
  TData = Extract<Awaited<ReturnType<typeof client.engine_manifest.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.engine_manifest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.engine_manifest.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEngineManifestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.engine_manifest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEngineManifestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEngineManifest<
  TData = Extract<Awaited<ReturnType<typeof client.engine_manifest.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.engine_manifest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.engine_manifest.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEngineManifestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.engine_manifest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEngineManifestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIndexQueryKey() {
  return ['', '/'] as const
}

export function getIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: Parameters<typeof client.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexQueryKey>
  >({
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
