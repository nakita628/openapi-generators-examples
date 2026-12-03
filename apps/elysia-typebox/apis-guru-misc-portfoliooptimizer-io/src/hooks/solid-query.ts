import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getAssetsKey() {
  return ['assets'] as const
}

export function getFactorsKey() {
  return ['factors'] as const
}

export function getPortfolioKey() {
  return ['portfolio'] as const
}

export function getPostAssetsAnalysisAbsorptionRatioMutationKey() {
  return ['assets', '/assets/analysis/absorption-ratio', 'POST'] as const
}

export function getPostAssetsAnalysisAbsorptionRatioMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.assets.analysis)['absorption-ratio']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.assets.analysis)['absorption-ratio']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.assets.analysis)['absorption-ratio']['post']>[0]
      options?: Parameters<(typeof client.assets.analysis)['absorption-ratio']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsAnalysisAbsorptionRatioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.analysis['absorption-ratio'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetsAnalysisAbsorptionRatio<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.assets.analysis)['absorption-ratio']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.assets.analysis)['absorption-ratio']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.assets.analysis)['absorption-ratio']['post']>[0]
            options?: Parameters<(typeof client.assets.analysis)['absorption-ratio']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssetsAnalysisAbsorptionRatioMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetsAnalysisTurbulenceIndexMutationKey() {
  return ['assets', '/assets/analysis/turbulence-index', 'POST'] as const
}

export function getPostAssetsAnalysisTurbulenceIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.assets.analysis)['turbulence-index']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.assets.analysis)['turbulence-index']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.assets.analysis)['turbulence-index']['post']>[0]
      options?: Parameters<(typeof client.assets.analysis)['turbulence-index']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsAnalysisTurbulenceIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.analysis['turbulence-index'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetsAnalysisTurbulenceIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.assets.analysis)['turbulence-index']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.assets.analysis)['turbulence-index']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.assets.analysis)['turbulence-index']['post']>[0]
            options?: Parameters<(typeof client.assets.analysis)['turbulence-index']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssetsAnalysisTurbulenceIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetsCorrelationMatrixMutationKey() {
  return ['assets', '/assets/correlation/matrix', 'POST'] as const
}

export function getPostAssetsCorrelationMatrixMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.correlation.matrix.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.assets.correlation.matrix.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.assets.correlation.matrix.post>[0]
      options?: Parameters<typeof client.assets.correlation.matrix.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsCorrelationMatrixMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.correlation.matrix.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetsCorrelationMatrix<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.correlation.matrix.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.assets.correlation.matrix.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.assets.correlation.matrix.post>[0]
            options?: Parameters<typeof client.assets.correlation.matrix.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssetsCorrelationMatrixMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetsCorrelationMatrixBoundsMutationKey() {
  return ['assets', '/assets/correlation/matrix/bounds', 'POST'] as const
}

export function getPostAssetsCorrelationMatrixBoundsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.correlation.matrix.bounds.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.assets.correlation.matrix.bounds.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.assets.correlation.matrix.bounds.post>[0]
      options?: Parameters<typeof client.assets.correlation.matrix.bounds.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsCorrelationMatrixBoundsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.correlation.matrix.bounds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetsCorrelationMatrixBounds<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.correlation.matrix.bounds.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.assets.correlation.matrix.bounds.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.assets.correlation.matrix.bounds.post>[0]
            options?: Parameters<typeof client.assets.correlation.matrix.bounds.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssetsCorrelationMatrixBoundsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetsCorrelationMatrixDenoisedMutationKey() {
  return ['assets', '/assets/correlation/matrix/denoised', 'POST'] as const
}

export function getPostAssetsCorrelationMatrixDenoisedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.correlation.matrix.denoised.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.assets.correlation.matrix.denoised.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.assets.correlation.matrix.denoised.post>[0]
      options?: Parameters<typeof client.assets.correlation.matrix.denoised.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsCorrelationMatrixDenoisedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.correlation.matrix.denoised.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetsCorrelationMatrixDenoised<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.correlation.matrix.denoised.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.assets.correlation.matrix.denoised.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.assets.correlation.matrix.denoised.post>[0]
            options?: Parameters<typeof client.assets.correlation.matrix.denoised.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssetsCorrelationMatrixDenoisedMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetsCorrelationMatrixDistanceMutationKey() {
  return ['assets', '/assets/correlation/matrix/distance', 'POST'] as const
}

export function getPostAssetsCorrelationMatrixDistanceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.correlation.matrix.distance.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.assets.correlation.matrix.distance.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.assets.correlation.matrix.distance.post>[0]
      options?: Parameters<typeof client.assets.correlation.matrix.distance.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsCorrelationMatrixDistanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.correlation.matrix.distance.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetsCorrelationMatrixDistance<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.correlation.matrix.distance.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.assets.correlation.matrix.distance.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.assets.correlation.matrix.distance.post>[0]
            options?: Parameters<typeof client.assets.correlation.matrix.distance.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssetsCorrelationMatrixDistanceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetsCorrelationMatrixEffectiveRankMutationKey() {
  return ['assets', '/assets/correlation/matrix/effective-rank', 'POST'] as const
}

export function getPostAssetsCorrelationMatrixEffectiveRankMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.assets.correlation.matrix)['effective-rank']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.assets.correlation.matrix)['effective-rank']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.assets.correlation.matrix)['effective-rank']['post']>[0]
      options?: Parameters<(typeof client.assets.correlation.matrix)['effective-rank']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsCorrelationMatrixEffectiveRankMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.correlation.matrix['effective-rank'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetsCorrelationMatrixEffectiveRank<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.assets.correlation.matrix)['effective-rank']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.assets.correlation.matrix)['effective-rank']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.assets.correlation.matrix)['effective-rank']['post']>[0]
            options?: Parameters<
              (typeof client.assets.correlation.matrix)['effective-rank']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssetsCorrelationMatrixEffectiveRankMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetsCorrelationMatrixInformativenessMutationKey() {
  return ['assets', '/assets/correlation/matrix/informativeness', 'POST'] as const
}

export function getPostAssetsCorrelationMatrixInformativenessMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.correlation.matrix.informativeness.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.assets.correlation.matrix.informativeness.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.assets.correlation.matrix.informativeness.post>[0]
      options?: Parameters<typeof client.assets.correlation.matrix.informativeness.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsCorrelationMatrixInformativenessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.correlation.matrix.informativeness.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetsCorrelationMatrixInformativeness<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.correlation.matrix.informativeness.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.assets.correlation.matrix.informativeness.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.assets.correlation.matrix.informativeness.post>[0]
            options?: Parameters<typeof client.assets.correlation.matrix.informativeness.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssetsCorrelationMatrixInformativenessMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetsCorrelationMatrixNearestMutationKey() {
  return ['assets', '/assets/correlation/matrix/nearest', 'POST'] as const
}

export function getPostAssetsCorrelationMatrixNearestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.correlation.matrix.nearest.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.assets.correlation.matrix.nearest.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.assets.correlation.matrix.nearest.post>[0]
      options?: Parameters<typeof client.assets.correlation.matrix.nearest.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsCorrelationMatrixNearestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.correlation.matrix.nearest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetsCorrelationMatrixNearest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.correlation.matrix.nearest.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.assets.correlation.matrix.nearest.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.assets.correlation.matrix.nearest.post>[0]
            options?: Parameters<typeof client.assets.correlation.matrix.nearest.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssetsCorrelationMatrixNearestMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetsCorrelationMatrixRandomMutationKey() {
  return ['assets', '/assets/correlation/matrix/random', 'POST'] as const
}

export function getPostAssetsCorrelationMatrixRandomMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.correlation.matrix.random.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.assets.correlation.matrix.random.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.assets.correlation.matrix.random.post>[0]
      options?: Parameters<typeof client.assets.correlation.matrix.random.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsCorrelationMatrixRandomMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.correlation.matrix.random.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetsCorrelationMatrixRandom<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.correlation.matrix.random.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.assets.correlation.matrix.random.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.assets.correlation.matrix.random.post>[0]
            options?: Parameters<typeof client.assets.correlation.matrix.random.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssetsCorrelationMatrixRandomMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetsCorrelationMatrixShrinkageMutationKey() {
  return ['assets', '/assets/correlation/matrix/shrinkage', 'POST'] as const
}

export function getPostAssetsCorrelationMatrixShrinkageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.correlation.matrix.shrinkage.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.assets.correlation.matrix.shrinkage.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.assets.correlation.matrix.shrinkage.post>[0]
      options?: Parameters<typeof client.assets.correlation.matrix.shrinkage.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsCorrelationMatrixShrinkageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.correlation.matrix.shrinkage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetsCorrelationMatrixShrinkage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.correlation.matrix.shrinkage.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.assets.correlation.matrix.shrinkage.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.assets.correlation.matrix.shrinkage.post>[0]
            options?: Parameters<typeof client.assets.correlation.matrix.shrinkage.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssetsCorrelationMatrixShrinkageMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetsCorrelationMatrixTheoryImpliedMutationKey() {
  return ['assets', '/assets/correlation/matrix/theory-implied', 'POST'] as const
}

export function getPostAssetsCorrelationMatrixTheoryImpliedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.assets.correlation.matrix)['theory-implied']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.assets.correlation.matrix)['theory-implied']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.assets.correlation.matrix)['theory-implied']['post']>[0]
      options?: Parameters<(typeof client.assets.correlation.matrix)['theory-implied']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsCorrelationMatrixTheoryImpliedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.correlation.matrix['theory-implied'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetsCorrelationMatrixTheoryImplied<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.assets.correlation.matrix)['theory-implied']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.assets.correlation.matrix)['theory-implied']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.assets.correlation.matrix)['theory-implied']['post']>[0]
            options?: Parameters<
              (typeof client.assets.correlation.matrix)['theory-implied']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssetsCorrelationMatrixTheoryImpliedMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetsCorrelationMatrixValidationMutationKey() {
  return ['assets', '/assets/correlation/matrix/validation', 'POST'] as const
}

export function getPostAssetsCorrelationMatrixValidationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.correlation.matrix.validation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.assets.correlation.matrix.validation.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.assets.correlation.matrix.validation.post>[0]
      options?: Parameters<typeof client.assets.correlation.matrix.validation.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsCorrelationMatrixValidationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.correlation.matrix.validation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetsCorrelationMatrixValidation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.correlation.matrix.validation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.assets.correlation.matrix.validation.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.assets.correlation.matrix.validation.post>[0]
            options?: Parameters<typeof client.assets.correlation.matrix.validation.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssetsCorrelationMatrixValidationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetsCovarianceMatrixMutationKey() {
  return ['assets', '/assets/covariance/matrix', 'POST'] as const
}

export function getPostAssetsCovarianceMatrixMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.covariance.matrix.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.assets.covariance.matrix.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.assets.covariance.matrix.post>[0]
      options?: Parameters<typeof client.assets.covariance.matrix.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsCovarianceMatrixMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.covariance.matrix.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetsCovarianceMatrix<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.covariance.matrix.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.assets.covariance.matrix.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.assets.covariance.matrix.post>[0]
            options?: Parameters<typeof client.assets.covariance.matrix.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssetsCovarianceMatrixMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetsCovarianceMatrixEffectiveRankMutationKey() {
  return ['assets', '/assets/covariance/matrix/effective-rank', 'POST'] as const
}

export function getPostAssetsCovarianceMatrixEffectiveRankMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.assets.covariance.matrix)['effective-rank']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.assets.covariance.matrix)['effective-rank']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.assets.covariance.matrix)['effective-rank']['post']>[0]
      options?: Parameters<(typeof client.assets.covariance.matrix)['effective-rank']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsCovarianceMatrixEffectiveRankMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.covariance.matrix['effective-rank'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetsCovarianceMatrixEffectiveRank<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.assets.covariance.matrix)['effective-rank']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.assets.covariance.matrix)['effective-rank']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.assets.covariance.matrix)['effective-rank']['post']>[0]
            options?: Parameters<
              (typeof client.assets.covariance.matrix)['effective-rank']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssetsCovarianceMatrixEffectiveRankMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetsCovarianceMatrixExponentiallyWeightedMutationKey() {
  return ['assets', '/assets/covariance/matrix/exponentially-weighted', 'POST'] as const
}

export function getPostAssetsCovarianceMatrixExponentiallyWeightedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.assets.covariance.matrix)['exponentially-weighted']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.assets.covariance.matrix)['exponentially-weighted']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.assets.covariance.matrix)['exponentially-weighted']['post']
      >[0]
      options?: Parameters<
        (typeof client.assets.covariance.matrix)['exponentially-weighted']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsCovarianceMatrixExponentiallyWeightedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.covariance.matrix['exponentially-weighted'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetsCovarianceMatrixExponentiallyWeighted<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.assets.covariance.matrix)['exponentially-weighted']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.assets.covariance.matrix)['exponentially-weighted']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.assets.covariance.matrix)['exponentially-weighted']['post']
            >[0]
            options?: Parameters<
              (typeof client.assets.covariance.matrix)['exponentially-weighted']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssetsCovarianceMatrixExponentiallyWeightedMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetsCovarianceMatrixValidationMutationKey() {
  return ['assets', '/assets/covariance/matrix/validation', 'POST'] as const
}

export function getPostAssetsCovarianceMatrixValidationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.covariance.matrix.validation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.assets.covariance.matrix.validation.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.assets.covariance.matrix.validation.post>[0]
      options?: Parameters<typeof client.assets.covariance.matrix.validation.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsCovarianceMatrixValidationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.covariance.matrix.validation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetsCovarianceMatrixValidation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.covariance.matrix.validation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.assets.covariance.matrix.validation.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.assets.covariance.matrix.validation.post>[0]
            options?: Parameters<typeof client.assets.covariance.matrix.validation.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssetsCovarianceMatrixValidationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetsKurtosisMutationKey() {
  return ['assets', '/assets/kurtosis', 'POST'] as const
}

export function getPostAssetsKurtosisMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.kurtosis.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.assets.kurtosis.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.assets.kurtosis.post>[0]
      options?: Parameters<typeof client.assets.kurtosis.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsKurtosisMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.kurtosis.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetsKurtosis<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.kurtosis.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.assets.kurtosis.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.assets.kurtosis.post>[0]
            options?: Parameters<typeof client.assets.kurtosis.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssetsKurtosisMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetsPricesAdjustedMutationKey() {
  return ['assets', '/assets/prices/adjusted', 'POST'] as const
}

export function getPostAssetsPricesAdjustedMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.prices.adjusted.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.assets.prices.adjusted.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.assets.prices.adjusted.post>[0]
      options?: Parameters<typeof client.assets.prices.adjusted.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsPricesAdjustedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.prices.adjusted.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetsPricesAdjusted<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.prices.adjusted.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.assets.prices.adjusted.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.assets.prices.adjusted.post>[0]
            options?: Parameters<typeof client.assets.prices.adjusted.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssetsPricesAdjustedMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetsPricesAdjustedForwardMutationKey() {
  return ['assets', '/assets/prices/adjusted/forward', 'POST'] as const
}

export function getPostAssetsPricesAdjustedForwardMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.prices.adjusted.forward.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.assets.prices.adjusted.forward.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.assets.prices.adjusted.forward.post>[0]
      options?: Parameters<typeof client.assets.prices.adjusted.forward.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsPricesAdjustedForwardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.prices.adjusted.forward.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetsPricesAdjustedForward<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.prices.adjusted.forward.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.assets.prices.adjusted.forward.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.assets.prices.adjusted.forward.post>[0]
            options?: Parameters<typeof client.assets.prices.adjusted.forward.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssetsPricesAdjustedForwardMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetsReturnsMutationKey() {
  return ['assets', '/assets/returns', 'POST'] as const
}

export function getPostAssetsReturnsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.returns.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.assets.returns.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.assets.returns.post>[0]
      options?: Parameters<typeof client.assets.returns.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsReturnsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.returns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetsReturns<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.returns.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.assets.returns.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.assets.returns.post>[0]
            options?: Parameters<typeof client.assets.returns.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssetsReturnsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetsReturnsAverageMutationKey() {
  return ['assets', '/assets/returns/average', 'POST'] as const
}

export function getPostAssetsReturnsAverageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.returns.average.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.assets.returns.average.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.assets.returns.average.post>[0]
      options?: Parameters<typeof client.assets.returns.average.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsReturnsAverageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.returns.average.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetsReturnsAverage<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.returns.average.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.assets.returns.average.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.assets.returns.average.post>[0]
            options?: Parameters<typeof client.assets.returns.average.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssetsReturnsAverageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetsReturnsSimulationBootstrapMutationKey() {
  return ['assets', '/assets/returns/simulation/bootstrap', 'POST'] as const
}

export function getPostAssetsReturnsSimulationBootstrapMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.returns.simulation.bootstrap.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.assets.returns.simulation.bootstrap.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.assets.returns.simulation.bootstrap.post>[0]
      options?: Parameters<typeof client.assets.returns.simulation.bootstrap.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsReturnsSimulationBootstrapMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.returns.simulation.bootstrap.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetsReturnsSimulationBootstrap<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.returns.simulation.bootstrap.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.assets.returns.simulation.bootstrap.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.assets.returns.simulation.bootstrap.post>[0]
            options?: Parameters<typeof client.assets.returns.simulation.bootstrap.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssetsReturnsSimulationBootstrapMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetsSkewnessMutationKey() {
  return ['assets', '/assets/skewness', 'POST'] as const
}

export function getPostAssetsSkewnessMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.skewness.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.assets.skewness.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.assets.skewness.post>[0]
      options?: Parameters<typeof client.assets.skewness.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsSkewnessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.skewness.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetsSkewness<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.skewness.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.assets.skewness.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.assets.skewness.post>[0]
            options?: Parameters<typeof client.assets.skewness.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssetsSkewnessMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetsVarianceMutationKey() {
  return ['assets', '/assets/variance', 'POST'] as const
}

export function getPostAssetsVarianceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.variance.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.assets.variance.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.assets.variance.post>[0]
      options?: Parameters<typeof client.assets.variance.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsVarianceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.variance.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetsVariance<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.variance.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.assets.variance.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.assets.variance.post>[0]
            options?: Parameters<typeof client.assets.variance.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssetsVarianceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetsVolatilityMutationKey() {
  return ['assets', '/assets/volatility', 'POST'] as const
}

export function getPostAssetsVolatilityMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.volatility.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.assets.volatility.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.assets.volatility.post>[0]
      options?: Parameters<typeof client.assets.volatility.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsVolatilityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.volatility.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetsVolatility<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.volatility.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.assets.volatility.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.assets.volatility.post>[0]
            options?: Parameters<typeof client.assets.volatility.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAssetsVolatilityMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFactorsResidualizationMutationKey() {
  return ['factors', '/factors/residualization', 'POST'] as const
}

export function getPostFactorsResidualizationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.factors.residualization.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.factors.residualization.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.factors.residualization.post>[0]
      options?: Parameters<typeof client.factors.residualization.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFactorsResidualizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.factors.residualization.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFactorsResidualization<
  TError = Exclude<Awaited<ReturnType<typeof client.factors.residualization.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.factors.residualization.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.factors.residualization.post>[0]
            options?: Parameters<typeof client.factors.residualization.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFactorsResidualizationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioAnalysisAlphaMutationKey() {
  return ['portfolio', '/portfolio/analysis/alpha', 'POST'] as const
}

export function getPostPortfolioAnalysisAlphaMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.portfolio.analysis.alpha.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.portfolio.analysis.alpha.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.portfolio.analysis.alpha.post>[0]
      options?: Parameters<typeof client.portfolio.analysis.alpha.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioAnalysisAlphaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.analysis.alpha.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioAnalysisAlpha<
  TError = Exclude<Awaited<ReturnType<typeof client.portfolio.analysis.alpha.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.portfolio.analysis.alpha.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.portfolio.analysis.alpha.post>[0]
            options?: Parameters<typeof client.portfolio.analysis.alpha.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioAnalysisAlphaMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioAnalysisBetaMutationKey() {
  return ['portfolio', '/portfolio/analysis/beta', 'POST'] as const
}

export function getPostPortfolioAnalysisBetaMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.portfolio.analysis.beta.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.portfolio.analysis.beta.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.portfolio.analysis.beta.post>[0]
      options?: Parameters<typeof client.portfolio.analysis.beta.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioAnalysisBetaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.analysis.beta.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioAnalysisBeta<
  TError = Exclude<Awaited<ReturnType<typeof client.portfolio.analysis.beta.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.portfolio.analysis.beta.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.portfolio.analysis.beta.post>[0]
            options?: Parameters<typeof client.portfolio.analysis.beta.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioAnalysisBetaMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioAnalysisConditionalValueAtRiskMutationKey() {
  return ['portfolio', '/portfolio/analysis/conditional-value-at-risk', 'POST'] as const
}

export function getPostPortfolioAnalysisConditionalValueAtRiskMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.analysis)['conditional-value-at-risk']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.analysis)['conditional-value-at-risk']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.portfolio.analysis)['conditional-value-at-risk']['post']>[0]
      options?: Parameters<
        (typeof client.portfolio.analysis)['conditional-value-at-risk']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioAnalysisConditionalValueAtRiskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.analysis['conditional-value-at-risk'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioAnalysisConditionalValueAtRisk<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.analysis)['conditional-value-at-risk']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.portfolio.analysis)['conditional-value-at-risk']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.analysis)['conditional-value-at-risk']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.analysis)['conditional-value-at-risk']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioAnalysisConditionalValueAtRiskMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioAnalysisContributionsReturnMutationKey() {
  return ['portfolio', '/portfolio/analysis/contributions/return', 'POST'] as const
}

export function getPostPortfolioAnalysisContributionsReturnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.portfolio.analysis.contributions.return.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.portfolio.analysis.contributions.return.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.portfolio.analysis.contributions.return.post>[0]
      options?: Parameters<typeof client.portfolio.analysis.contributions.return.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioAnalysisContributionsReturnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.analysis.contributions.return.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioAnalysisContributionsReturn<
  TError = Exclude<
    Awaited<ReturnType<typeof client.portfolio.analysis.contributions.return.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.portfolio.analysis.contributions.return.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.portfolio.analysis.contributions.return.post>[0]
            options?: Parameters<typeof client.portfolio.analysis.contributions.return.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioAnalysisContributionsReturnMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioAnalysisContributionsRiskMutationKey() {
  return ['portfolio', '/portfolio/analysis/contributions/risk', 'POST'] as const
}

export function getPostPortfolioAnalysisContributionsRiskMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.portfolio.analysis.contributions.risk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.portfolio.analysis.contributions.risk.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.portfolio.analysis.contributions.risk.post>[0]
      options?: Parameters<typeof client.portfolio.analysis.contributions.risk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioAnalysisContributionsRiskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.analysis.contributions.risk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioAnalysisContributionsRisk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.portfolio.analysis.contributions.risk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.portfolio.analysis.contributions.risk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.portfolio.analysis.contributions.risk.post>[0]
            options?: Parameters<typeof client.portfolio.analysis.contributions.risk.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioAnalysisContributionsRiskMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioAnalysisCorrelationSpectrumMutationKey() {
  return ['portfolio', '/portfolio/analysis/correlation-spectrum', 'POST'] as const
}

export function getPostPortfolioAnalysisCorrelationSpectrumMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.analysis)['correlation-spectrum']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.analysis)['correlation-spectrum']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.portfolio.analysis)['correlation-spectrum']['post']>[0]
      options?: Parameters<(typeof client.portfolio.analysis)['correlation-spectrum']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioAnalysisCorrelationSpectrumMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.analysis['correlation-spectrum'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioAnalysisCorrelationSpectrum<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.analysis)['correlation-spectrum']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.portfolio.analysis)['correlation-spectrum']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.portfolio.analysis)['correlation-spectrum']['post']>[0]
            options?: Parameters<
              (typeof client.portfolio.analysis)['correlation-spectrum']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioAnalysisCorrelationSpectrumMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioAnalysisDiversificationRatioMutationKey() {
  return ['portfolio', '/portfolio/analysis/diversification-ratio', 'POST'] as const
}

export function getPostPortfolioAnalysisDiversificationRatioMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.analysis)['diversification-ratio']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.analysis)['diversification-ratio']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.portfolio.analysis)['diversification-ratio']['post']>[0]
      options?: Parameters<(typeof client.portfolio.analysis)['diversification-ratio']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioAnalysisDiversificationRatioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.analysis['diversification-ratio'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioAnalysisDiversificationRatio<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.analysis)['diversification-ratio']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.portfolio.analysis)['diversification-ratio']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.portfolio.analysis)['diversification-ratio']['post']>[0]
            options?: Parameters<
              (typeof client.portfolio.analysis)['diversification-ratio']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioAnalysisDiversificationRatioMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioAnalysisDrawdownsMutationKey() {
  return ['portfolio', '/portfolio/analysis/drawdowns', 'POST'] as const
}

export function getPostPortfolioAnalysisDrawdownsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.portfolio.analysis.drawdowns.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.portfolio.analysis.drawdowns.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.portfolio.analysis.drawdowns.post>[0]
      options?: Parameters<typeof client.portfolio.analysis.drawdowns.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioAnalysisDrawdownsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.analysis.drawdowns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioAnalysisDrawdowns<
  TError = Exclude<
    Awaited<ReturnType<typeof client.portfolio.analysis.drawdowns.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.portfolio.analysis.drawdowns.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.portfolio.analysis.drawdowns.post>[0]
            options?: Parameters<typeof client.portfolio.analysis.drawdowns.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioAnalysisDrawdownsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioAnalysisEffectiveNumberOfBetsMutationKey() {
  return ['portfolio', '/portfolio/analysis/effective-number-of-bets', 'POST'] as const
}

export function getPostPortfolioAnalysisEffectiveNumberOfBetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.analysis)['effective-number-of-bets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.analysis)['effective-number-of-bets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.portfolio.analysis)['effective-number-of-bets']['post']>[0]
      options?: Parameters<
        (typeof client.portfolio.analysis)['effective-number-of-bets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioAnalysisEffectiveNumberOfBetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.analysis['effective-number-of-bets'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioAnalysisEffectiveNumberOfBets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.analysis)['effective-number-of-bets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.portfolio.analysis)['effective-number-of-bets']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.analysis)['effective-number-of-bets']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.analysis)['effective-number-of-bets']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioAnalysisEffectiveNumberOfBetsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioAnalysisFactorsExposuresMutationKey() {
  return ['portfolio', '/portfolio/analysis/factors/exposures', 'POST'] as const
}

export function getPostPortfolioAnalysisFactorsExposuresMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.portfolio.analysis.factors.exposures.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.portfolio.analysis.factors.exposures.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.portfolio.analysis.factors.exposures.post>[0]
      options?: Parameters<typeof client.portfolio.analysis.factors.exposures.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioAnalysisFactorsExposuresMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.analysis.factors.exposures.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioAnalysisFactorsExposures<
  TError = Exclude<
    Awaited<ReturnType<typeof client.portfolio.analysis.factors.exposures.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.portfolio.analysis.factors.exposures.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.portfolio.analysis.factors.exposures.post>[0]
            options?: Parameters<typeof client.portfolio.analysis.factors.exposures.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioAnalysisFactorsExposuresMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioAnalysisMeanVarianceEfficientFrontierMutationKey() {
  return ['portfolio', '/portfolio/analysis/mean-variance/efficient-frontier', 'POST'] as const
}

export function getPostPortfolioAnalysisMeanVarianceEfficientFrontierMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.analysis)['mean-variance']['efficient-frontier']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.portfolio.analysis)['mean-variance']['efficient-frontier']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.portfolio.analysis)['mean-variance']['efficient-frontier']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.analysis)['mean-variance']['efficient-frontier']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioAnalysisMeanVarianceEfficientFrontierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.analysis['mean-variance'][
        'efficient-frontier'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioAnalysisMeanVarianceEfficientFrontier<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.analysis)['mean-variance']['efficient-frontier']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.portfolio.analysis)['mean-variance']['efficient-frontier']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.analysis)['mean-variance']['efficient-frontier']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.analysis)['mean-variance']['efficient-frontier']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioAnalysisMeanVarianceEfficientFrontierMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioAnalysisMeanVarianceMinimumVarianceFrontierMutationKey() {
  return [
    'portfolio',
    '/portfolio/analysis/mean-variance/minimum-variance-frontier',
    'POST',
  ] as const
}

export function getPostPortfolioAnalysisMeanVarianceMinimumVarianceFrontierMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.portfolio.analysis)['mean-variance']['minimum-variance-frontier']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.portfolio.analysis)['mean-variance']['minimum-variance-frontier']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.portfolio.analysis)['mean-variance']['minimum-variance-frontier']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.analysis)['mean-variance']['minimum-variance-frontier']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioAnalysisMeanVarianceMinimumVarianceFrontierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.analysis['mean-variance'][
        'minimum-variance-frontier'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioAnalysisMeanVarianceMinimumVarianceFrontier<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.portfolio.analysis)['mean-variance']['minimum-variance-frontier']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.portfolio.analysis)['mean-variance']['minimum-variance-frontier']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.analysis)['mean-variance']['minimum-variance-frontier']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.analysis)['mean-variance']['minimum-variance-frontier']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostPortfolioAnalysisMeanVarianceMinimumVarianceFrontierMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioAnalysisReturnMutationKey() {
  return ['portfolio', '/portfolio/analysis/return', 'POST'] as const
}

export function getPostPortfolioAnalysisReturnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.portfolio.analysis.return.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.portfolio.analysis.return.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.portfolio.analysis.return.post>[0]
      options?: Parameters<typeof client.portfolio.analysis.return.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioAnalysisReturnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.analysis.return.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioAnalysisReturn<
  TError = Exclude<
    Awaited<ReturnType<typeof client.portfolio.analysis.return.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.portfolio.analysis.return.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.portfolio.analysis.return.post>[0]
            options?: Parameters<typeof client.portfolio.analysis.return.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioAnalysisReturnMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioAnalysisReturnsAverageMutationKey() {
  return ['portfolio', '/portfolio/analysis/returns/average', 'POST'] as const
}

export function getPostPortfolioAnalysisReturnsAverageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.portfolio.analysis.returns.average.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.portfolio.analysis.returns.average.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.portfolio.analysis.returns.average.post>[0]
      options?: Parameters<typeof client.portfolio.analysis.returns.average.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioAnalysisReturnsAverageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.analysis.returns.average.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioAnalysisReturnsAverage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.portfolio.analysis.returns.average.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.portfolio.analysis.returns.average.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.portfolio.analysis.returns.average.post>[0]
            options?: Parameters<typeof client.portfolio.analysis.returns.average.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioAnalysisReturnsAverageMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioAnalysisSharpeRatioMutationKey() {
  return ['portfolio', '/portfolio/analysis/sharpe-ratio', 'POST'] as const
}

export function getPostPortfolioAnalysisSharpeRatioMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.portfolio.analysis)['sharpe-ratio']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.analysis)['sharpe-ratio']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.portfolio.analysis)['sharpe-ratio']['post']>[0]
      options?: Parameters<(typeof client.portfolio.analysis)['sharpe-ratio']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioAnalysisSharpeRatioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.analysis['sharpe-ratio'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioAnalysisSharpeRatio<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.portfolio.analysis)['sharpe-ratio']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.portfolio.analysis)['sharpe-ratio']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.portfolio.analysis)['sharpe-ratio']['post']>[0]
            options?: Parameters<(typeof client.portfolio.analysis)['sharpe-ratio']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioAnalysisSharpeRatioMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioAnalysisSharpeRatioBiasAdjustedMutationKey() {
  return ['portfolio', '/portfolio/analysis/sharpe-ratio/bias-adjusted', 'POST'] as const
}

export function getPostPortfolioAnalysisSharpeRatioBiasAdjustedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.analysis)['sharpe-ratio']['bias-adjusted']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.portfolio.analysis)['sharpe-ratio']['bias-adjusted']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.portfolio.analysis)['sharpe-ratio']['bias-adjusted']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.analysis)['sharpe-ratio']['bias-adjusted']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioAnalysisSharpeRatioBiasAdjustedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.analysis['sharpe-ratio']['bias-adjusted'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioAnalysisSharpeRatioBiasAdjusted<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.analysis)['sharpe-ratio']['bias-adjusted']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.portfolio.analysis)['sharpe-ratio']['bias-adjusted']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.analysis)['sharpe-ratio']['bias-adjusted']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.analysis)['sharpe-ratio']['bias-adjusted']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioAnalysisSharpeRatioBiasAdjustedMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioAnalysisSharpeRatioConfidenceIntervalMutationKey() {
  return ['portfolio', '/portfolio/analysis/sharpe-ratio/confidence-interval', 'POST'] as const
}

export function getPostPortfolioAnalysisSharpeRatioConfidenceIntervalMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.analysis)['sharpe-ratio']['confidence-interval']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.portfolio.analysis)['sharpe-ratio']['confidence-interval']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.portfolio.analysis)['sharpe-ratio']['confidence-interval']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.analysis)['sharpe-ratio']['confidence-interval']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioAnalysisSharpeRatioConfidenceIntervalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.analysis['sharpe-ratio'][
        'confidence-interval'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioAnalysisSharpeRatioConfidenceInterval<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.analysis)['sharpe-ratio']['confidence-interval']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.portfolio.analysis)['sharpe-ratio']['confidence-interval']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.analysis)['sharpe-ratio']['confidence-interval']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.analysis)['sharpe-ratio']['confidence-interval']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioAnalysisSharpeRatioConfidenceIntervalMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioAnalysisSharpeRatioProbabilisticMutationKey() {
  return ['portfolio', '/portfolio/analysis/sharpe-ratio/probabilistic', 'POST'] as const
}

export function getPostPortfolioAnalysisSharpeRatioProbabilisticMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioAnalysisSharpeRatioProbabilisticMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.analysis['sharpe-ratio'].probabilistic.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioAnalysisSharpeRatioProbabilistic<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioAnalysisSharpeRatioProbabilisticMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioAnalysisSharpeRatioProbabilisticMinimumTrackRecordLengthMutationKey() {
  return [
    'portfolio',
    '/portfolio/analysis/sharpe-ratio/probabilistic/minimum-track-record-length',
    'POST',
  ] as const
}

export function getPostPortfolioAnalysisSharpeRatioProbabilisticMinimumTrackRecordLengthMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['minimum-track-record-length']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['minimum-track-record-length']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['minimum-track-record-length']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['minimum-track-record-length']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostPortfolioAnalysisSharpeRatioProbabilisticMinimumTrackRecordLengthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.analysis['sharpe-ratio'].probabilistic[
        'minimum-track-record-length'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioAnalysisSharpeRatioProbabilisticMinimumTrackRecordLength<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['minimum-track-record-length']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['minimum-track-record-length']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['minimum-track-record-length']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['minimum-track-record-length']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostPortfolioAnalysisSharpeRatioProbabilisticMinimumTrackRecordLengthMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioAnalysisTrackingErrorMutationKey() {
  return ['portfolio', '/portfolio/analysis/tracking-error', 'POST'] as const
}

export function getPostPortfolioAnalysisTrackingErrorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.portfolio.analysis)['tracking-error']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.analysis)['tracking-error']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.portfolio.analysis)['tracking-error']['post']>[0]
      options?: Parameters<(typeof client.portfolio.analysis)['tracking-error']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioAnalysisTrackingErrorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.analysis['tracking-error'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioAnalysisTrackingError<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.portfolio.analysis)['tracking-error']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.portfolio.analysis)['tracking-error']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.portfolio.analysis)['tracking-error']['post']>[0]
            options?: Parameters<(typeof client.portfolio.analysis)['tracking-error']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioAnalysisTrackingErrorMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioAnalysisUlcerIndexMutationKey() {
  return ['portfolio', '/portfolio/analysis/ulcer-index', 'POST'] as const
}

export function getPostPortfolioAnalysisUlcerIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.portfolio.analysis)['ulcer-index']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.analysis)['ulcer-index']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.portfolio.analysis)['ulcer-index']['post']>[0]
      options?: Parameters<(typeof client.portfolio.analysis)['ulcer-index']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioAnalysisUlcerIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.analysis['ulcer-index'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioAnalysisUlcerIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.portfolio.analysis)['ulcer-index']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.portfolio.analysis)['ulcer-index']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.portfolio.analysis)['ulcer-index']['post']>[0]
            options?: Parameters<(typeof client.portfolio.analysis)['ulcer-index']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioAnalysisUlcerIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioAnalysisUlcerPerformanceIndexMutationKey() {
  return ['portfolio', '/portfolio/analysis/ulcer-performance-index', 'POST'] as const
}

export function getPostPortfolioAnalysisUlcerPerformanceIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.analysis)['ulcer-performance-index']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.analysis)['ulcer-performance-index']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.portfolio.analysis)['ulcer-performance-index']['post']>[0]
      options?: Parameters<(typeof client.portfolio.analysis)['ulcer-performance-index']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioAnalysisUlcerPerformanceIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.analysis['ulcer-performance-index'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioAnalysisUlcerPerformanceIndex<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.analysis)['ulcer-performance-index']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.portfolio.analysis)['ulcer-performance-index']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.analysis)['ulcer-performance-index']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.analysis)['ulcer-performance-index']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioAnalysisUlcerPerformanceIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioAnalysisValueAtRiskMutationKey() {
  return ['portfolio', '/portfolio/analysis/value-at-risk', 'POST'] as const
}

export function getPostPortfolioAnalysisValueAtRiskMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.portfolio.analysis)['value-at-risk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.analysis)['value-at-risk']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.portfolio.analysis)['value-at-risk']['post']>[0]
      options?: Parameters<(typeof client.portfolio.analysis)['value-at-risk']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioAnalysisValueAtRiskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.analysis['value-at-risk'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioAnalysisValueAtRisk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.portfolio.analysis)['value-at-risk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.portfolio.analysis)['value-at-risk']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.portfolio.analysis)['value-at-risk']['post']>[0]
            options?: Parameters<(typeof client.portfolio.analysis)['value-at-risk']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioAnalysisValueAtRiskMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioAnalysisVolatilityMutationKey() {
  return ['portfolio', '/portfolio/analysis/volatility', 'POST'] as const
}

export function getPostPortfolioAnalysisVolatilityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.portfolio.analysis.volatility.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.portfolio.analysis.volatility.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.portfolio.analysis.volatility.post>[0]
      options?: Parameters<typeof client.portfolio.analysis.volatility.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioAnalysisVolatilityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.analysis.volatility.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioAnalysisVolatility<
  TError = Exclude<
    Awaited<ReturnType<typeof client.portfolio.analysis.volatility.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.portfolio.analysis.volatility.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.portfolio.analysis.volatility.post>[0]
            options?: Parameters<typeof client.portfolio.analysis.volatility.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioAnalysisVolatilityMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioConstructionInvestableMutationKey() {
  return ['portfolio', '/portfolio/construction/investable', 'POST'] as const
}

export function getPostPortfolioConstructionInvestableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.portfolio.construction.investable.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.portfolio.construction.investable.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.portfolio.construction.investable.post>[0]
      options?: Parameters<typeof client.portfolio.construction.investable.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioConstructionInvestableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.construction.investable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioConstructionInvestable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.portfolio.construction.investable.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.portfolio.construction.investable.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.portfolio.construction.investable.post>[0]
            options?: Parameters<typeof client.portfolio.construction.investable.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioConstructionInvestableMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioConstructionMimickingMutationKey() {
  return ['portfolio', '/portfolio/construction/mimicking', 'POST'] as const
}

export function getPostPortfolioConstructionMimickingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.portfolio.construction.mimicking.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.portfolio.construction.mimicking.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.portfolio.construction.mimicking.post>[0]
      options?: Parameters<typeof client.portfolio.construction.mimicking.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioConstructionMimickingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.construction.mimicking.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioConstructionMimicking<
  TError = Exclude<
    Awaited<ReturnType<typeof client.portfolio.construction.mimicking.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.portfolio.construction.mimicking.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.portfolio.construction.mimicking.post>[0]
            options?: Parameters<typeof client.portfolio.construction.mimicking.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioConstructionMimickingMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioConstructionRandomMutationKey() {
  return ['portfolio', '/portfolio/construction/random', 'POST'] as const
}

export function getPostPortfolioConstructionRandomMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.portfolio.construction.random.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.portfolio.construction.random.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.portfolio.construction.random.post>[0]
      options?: Parameters<typeof client.portfolio.construction.random.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioConstructionRandomMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.construction.random.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioConstructionRandom<
  TError = Exclude<
    Awaited<ReturnType<typeof client.portfolio.construction.random.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.portfolio.construction.random.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.portfolio.construction.random.post>[0]
            options?: Parameters<typeof client.portfolio.construction.random.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioConstructionRandomMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioOptimizationEqualRiskContributionsMutationKey() {
  return ['portfolio', '/portfolio/optimization/equal-risk-contributions', 'POST'] as const
}

export function getPostPortfolioOptimizationEqualRiskContributionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['equal-risk-contributions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.portfolio.optimization)['equal-risk-contributions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['equal-risk-contributions']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['equal-risk-contributions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioOptimizationEqualRiskContributionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.optimization['equal-risk-contributions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioOptimizationEqualRiskContributions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['equal-risk-contributions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.portfolio.optimization)['equal-risk-contributions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.optimization)['equal-risk-contributions']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['equal-risk-contributions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioOptimizationEqualRiskContributionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioOptimizationEqualSharpeRatioContributionsMutationKey() {
  return ['portfolio', '/portfolio/optimization/equal-sharpe-ratio-contributions', 'POST'] as const
}

export function getPostPortfolioOptimizationEqualSharpeRatioContributionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['equal-sharpe-ratio-contributions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.portfolio.optimization)['equal-sharpe-ratio-contributions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['equal-sharpe-ratio-contributions']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['equal-sharpe-ratio-contributions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioOptimizationEqualSharpeRatioContributionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.optimization[
        'equal-sharpe-ratio-contributions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioOptimizationEqualSharpeRatioContributions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['equal-sharpe-ratio-contributions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.portfolio.optimization)['equal-sharpe-ratio-contributions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.optimization)['equal-sharpe-ratio-contributions']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['equal-sharpe-ratio-contributions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostPortfolioOptimizationEqualSharpeRatioContributionsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioOptimizationEqualVolatilityWeightedMutationKey() {
  return ['portfolio', '/portfolio/optimization/equal-volatility-weighted', 'POST'] as const
}

export function getPostPortfolioOptimizationEqualVolatilityWeightedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['equal-volatility-weighted']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.portfolio.optimization)['equal-volatility-weighted']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['equal-volatility-weighted']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['equal-volatility-weighted']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioOptimizationEqualVolatilityWeightedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.optimization['equal-volatility-weighted'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioOptimizationEqualVolatilityWeighted<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['equal-volatility-weighted']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.portfolio.optimization)['equal-volatility-weighted']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.optimization)['equal-volatility-weighted']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['equal-volatility-weighted']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioOptimizationEqualVolatilityWeightedMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioOptimizationEqualWeightedMutationKey() {
  return ['portfolio', '/portfolio/optimization/equal-weighted', 'POST'] as const
}

export function getPostPortfolioOptimizationEqualWeightedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.portfolio.optimization)['equal-weighted']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.optimization)['equal-weighted']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.portfolio.optimization)['equal-weighted']['post']>[0]
      options?: Parameters<(typeof client.portfolio.optimization)['equal-weighted']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioOptimizationEqualWeightedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.optimization['equal-weighted'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioOptimizationEqualWeighted<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.portfolio.optimization)['equal-weighted']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.portfolio.optimization)['equal-weighted']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.portfolio.optimization)['equal-weighted']['post']>[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['equal-weighted']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioOptimizationEqualWeightedMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioOptimizationHierarchicalRiskParityMutationKey() {
  return ['portfolio', '/portfolio/optimization/hierarchical-risk-parity', 'POST'] as const
}

export function getPostPortfolioOptimizationHierarchicalRiskParityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['hierarchical-risk-parity']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.portfolio.optimization)['hierarchical-risk-parity']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['hierarchical-risk-parity']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['hierarchical-risk-parity']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioOptimizationHierarchicalRiskParityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.optimization['hierarchical-risk-parity'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioOptimizationHierarchicalRiskParity<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['hierarchical-risk-parity']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.portfolio.optimization)['hierarchical-risk-parity']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.optimization)['hierarchical-risk-parity']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['hierarchical-risk-parity']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioOptimizationHierarchicalRiskParityMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioOptimizationHierarchicalRiskParityClusteringBasedMutationKey() {
  return [
    'portfolio',
    '/portfolio/optimization/hierarchical-risk-parity/clustering-based',
    'POST',
  ] as const
}

export function getPostPortfolioOptimizationHierarchicalRiskParityClusteringBasedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.portfolio.optimization)['hierarchical-risk-parity']['clustering-based']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.portfolio.optimization)['hierarchical-risk-parity']['clustering-based']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['hierarchical-risk-parity']['clustering-based']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['hierarchical-risk-parity']['clustering-based']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioOptimizationHierarchicalRiskParityClusteringBasedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.optimization['hierarchical-risk-parity'][
        'clustering-based'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioOptimizationHierarchicalRiskParityClusteringBased<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.portfolio.optimization)['hierarchical-risk-parity']['clustering-based']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.portfolio.optimization)['hierarchical-risk-parity']['clustering-based']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.optimization)['hierarchical-risk-parity']['clustering-based']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['hierarchical-risk-parity']['clustering-based']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostPortfolioOptimizationHierarchicalRiskParityClusteringBasedMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioOptimizationInverseVarianceWeightedMutationKey() {
  return ['portfolio', '/portfolio/optimization/inverse-variance-weighted', 'POST'] as const
}

export function getPostPortfolioOptimizationInverseVarianceWeightedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['inverse-variance-weighted']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.portfolio.optimization)['inverse-variance-weighted']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['inverse-variance-weighted']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['inverse-variance-weighted']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioOptimizationInverseVarianceWeightedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.optimization['inverse-variance-weighted'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioOptimizationInverseVarianceWeighted<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['inverse-variance-weighted']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.portfolio.optimization)['inverse-variance-weighted']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.optimization)['inverse-variance-weighted']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['inverse-variance-weighted']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioOptimizationInverseVarianceWeightedMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioOptimizationInverseVolatilityWeightedMutationKey() {
  return ['portfolio', '/portfolio/optimization/inverse-volatility-weighted', 'POST'] as const
}

export function getPostPortfolioOptimizationInverseVolatilityWeightedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['inverse-volatility-weighted']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.portfolio.optimization)['inverse-volatility-weighted']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['inverse-volatility-weighted']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['inverse-volatility-weighted']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioOptimizationInverseVolatilityWeightedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.optimization[
        'inverse-volatility-weighted'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioOptimizationInverseVolatilityWeighted<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['inverse-volatility-weighted']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.portfolio.optimization)['inverse-volatility-weighted']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.optimization)['inverse-volatility-weighted']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['inverse-volatility-weighted']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioOptimizationInverseVolatilityWeightedMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioOptimizationMarketCapitalizationWeightedMutationKey() {
  return ['portfolio', '/portfolio/optimization/market-capitalization-weighted', 'POST'] as const
}

export function getPostPortfolioOptimizationMarketCapitalizationWeightedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['market-capitalization-weighted']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.portfolio.optimization)['market-capitalization-weighted']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['market-capitalization-weighted']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['market-capitalization-weighted']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioOptimizationMarketCapitalizationWeightedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.optimization[
        'market-capitalization-weighted'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioOptimizationMarketCapitalizationWeighted<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['market-capitalization-weighted']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.portfolio.optimization)['market-capitalization-weighted']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.optimization)['market-capitalization-weighted']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['market-capitalization-weighted']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostPortfolioOptimizationMarketCapitalizationWeightedMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioOptimizationMaximumDecorrelationMutationKey() {
  return ['portfolio', '/portfolio/optimization/maximum-decorrelation', 'POST'] as const
}

export function getPostPortfolioOptimizationMaximumDecorrelationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['maximum-decorrelation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.optimization)['maximum-decorrelation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.portfolio.optimization)['maximum-decorrelation']['post']>[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['maximum-decorrelation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioOptimizationMaximumDecorrelationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.optimization['maximum-decorrelation'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioOptimizationMaximumDecorrelation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['maximum-decorrelation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.portfolio.optimization)['maximum-decorrelation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.optimization)['maximum-decorrelation']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['maximum-decorrelation']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioOptimizationMaximumDecorrelationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioOptimizationMaximumReturnMutationKey() {
  return ['portfolio', '/portfolio/optimization/maximum-return', 'POST'] as const
}

export function getPostPortfolioOptimizationMaximumReturnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.portfolio.optimization)['maximum-return']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.optimization)['maximum-return']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.portfolio.optimization)['maximum-return']['post']>[0]
      options?: Parameters<(typeof client.portfolio.optimization)['maximum-return']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioOptimizationMaximumReturnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.optimization['maximum-return'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioOptimizationMaximumReturn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.portfolio.optimization)['maximum-return']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.portfolio.optimization)['maximum-return']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.portfolio.optimization)['maximum-return']['post']>[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['maximum-return']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioOptimizationMaximumReturnMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioOptimizationMaximumReturnDiversifiedMutationKey() {
  return ['portfolio', '/portfolio/optimization/maximum-return/diversified', 'POST'] as const
}

export function getPostPortfolioOptimizationMaximumReturnDiversifiedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['maximum-return']['diversified']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.portfolio.optimization)['maximum-return']['diversified']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['maximum-return']['diversified']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['maximum-return']['diversified']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioOptimizationMaximumReturnDiversifiedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.optimization[
        'maximum-return'
      ].diversified.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioOptimizationMaximumReturnDiversified<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['maximum-return']['diversified']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.portfolio.optimization)['maximum-return']['diversified']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.optimization)['maximum-return']['diversified']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['maximum-return']['diversified']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioOptimizationMaximumReturnDiversifiedMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioOptimizationMaximumReturnSubsetResamplingBasedMutationKey() {
  return [
    'portfolio',
    '/portfolio/optimization/maximum-return/subset-resampling-based',
    'POST',
  ] as const
}

export function getPostPortfolioOptimizationMaximumReturnSubsetResamplingBasedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.portfolio.optimization)['maximum-return']['subset-resampling-based']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.portfolio.optimization)['maximum-return']['subset-resampling-based']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['maximum-return']['subset-resampling-based']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['maximum-return']['subset-resampling-based']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioOptimizationMaximumReturnSubsetResamplingBasedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.optimization['maximum-return'][
        'subset-resampling-based'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioOptimizationMaximumReturnSubsetResamplingBased<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.portfolio.optimization)['maximum-return']['subset-resampling-based']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.portfolio.optimization)['maximum-return']['subset-resampling-based']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.optimization)['maximum-return']['subset-resampling-based']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['maximum-return']['subset-resampling-based']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostPortfolioOptimizationMaximumReturnSubsetResamplingBasedMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioOptimizationMaximumSharpeRatioMutationKey() {
  return ['portfolio', '/portfolio/optimization/maximum-sharpe-ratio', 'POST'] as const
}

export function getPostPortfolioOptimizationMaximumSharpeRatioMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['maximum-sharpe-ratio']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.optimization)['maximum-sharpe-ratio']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.portfolio.optimization)['maximum-sharpe-ratio']['post']>[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioOptimizationMaximumSharpeRatioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.optimization['maximum-sharpe-ratio'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioOptimizationMaximumSharpeRatio<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['maximum-sharpe-ratio']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.portfolio.optimization)['maximum-sharpe-ratio']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioOptimizationMaximumSharpeRatioMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioOptimizationMaximumSharpeRatioDiversifiedMutationKey() {
  return ['portfolio', '/portfolio/optimization/maximum-sharpe-ratio/diversified', 'POST'] as const
}

export function getPostPortfolioOptimizationMaximumSharpeRatioDiversifiedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['diversified']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['diversified']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['diversified']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['diversified']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioOptimizationMaximumSharpeRatioDiversifiedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.optimization[
        'maximum-sharpe-ratio'
      ].diversified.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioOptimizationMaximumSharpeRatioDiversified<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['diversified']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['diversified']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['diversified']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['diversified']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostPortfolioOptimizationMaximumSharpeRatioDiversifiedMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioOptimizationMaximumSharpeRatioSubsetResamplingBasedMutationKey() {
  return [
    'portfolio',
    '/portfolio/optimization/maximum-sharpe-ratio/subset-resampling-based',
    'POST',
  ] as const
}

export function getPostPortfolioOptimizationMaximumSharpeRatioSubsetResamplingBasedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['subset-resampling-based']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['subset-resampling-based']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['subset-resampling-based']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['subset-resampling-based']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioOptimizationMaximumSharpeRatioSubsetResamplingBasedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.optimization['maximum-sharpe-ratio'][
        'subset-resampling-based'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioOptimizationMaximumSharpeRatioSubsetResamplingBased<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['subset-resampling-based']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['subset-resampling-based']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['subset-resampling-based']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['subset-resampling-based']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostPortfolioOptimizationMaximumSharpeRatioSubsetResamplingBasedMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioOptimizationMaximumUlcerPerformanceIndexMutationKey() {
  return ['portfolio', '/portfolio/optimization/maximum-ulcer-performance-index', 'POST'] as const
}

export function getPostPortfolioOptimizationMaximumUlcerPerformanceIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['maximum-ulcer-performance-index']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.portfolio.optimization)['maximum-ulcer-performance-index']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['maximum-ulcer-performance-index']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['maximum-ulcer-performance-index']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioOptimizationMaximumUlcerPerformanceIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.optimization[
        'maximum-ulcer-performance-index'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioOptimizationMaximumUlcerPerformanceIndex<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['maximum-ulcer-performance-index']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.portfolio.optimization)['maximum-ulcer-performance-index']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.optimization)['maximum-ulcer-performance-index']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['maximum-ulcer-performance-index']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostPortfolioOptimizationMaximumUlcerPerformanceIndexMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioOptimizationMeanVarianceEfficientMutationKey() {
  return ['portfolio', '/portfolio/optimization/mean-variance-efficient', 'POST'] as const
}

export function getPostPortfolioOptimizationMeanVarianceEfficientMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['mean-variance-efficient']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.portfolio.optimization)['mean-variance-efficient']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.portfolio.optimization)['mean-variance-efficient']['post']>[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['mean-variance-efficient']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioOptimizationMeanVarianceEfficientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.optimization['mean-variance-efficient'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioOptimizationMeanVarianceEfficient<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['mean-variance-efficient']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.portfolio.optimization)['mean-variance-efficient']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.optimization)['mean-variance-efficient']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['mean-variance-efficient']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioOptimizationMeanVarianceEfficientMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioOptimizationMeanVarianceEfficientDiversifiedMutationKey() {
  return [
    'portfolio',
    '/portfolio/optimization/mean-variance-efficient/diversified',
    'POST',
  ] as const
}

export function getPostPortfolioOptimizationMeanVarianceEfficientDiversifiedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.portfolio.optimization)['mean-variance-efficient']['diversified']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.portfolio.optimization)['mean-variance-efficient']['diversified']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['mean-variance-efficient']['diversified']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['mean-variance-efficient']['diversified']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioOptimizationMeanVarianceEfficientDiversifiedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.optimization[
        'mean-variance-efficient'
      ].diversified.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioOptimizationMeanVarianceEfficientDiversified<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.portfolio.optimization)['mean-variance-efficient']['diversified']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.portfolio.optimization)['mean-variance-efficient']['diversified']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.optimization)['mean-variance-efficient']['diversified']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['mean-variance-efficient']['diversified']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostPortfolioOptimizationMeanVarianceEfficientDiversifiedMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioOptimizationMeanVarianceEfficientSubsetResamplingBasedMutationKey() {
  return [
    'portfolio',
    '/portfolio/optimization/mean-variance-efficient/subset-resampling-based',
    'POST',
  ] as const
}

export function getPostPortfolioOptimizationMeanVarianceEfficientSubsetResamplingBasedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.portfolio.optimization)['mean-variance-efficient']['subset-resampling-based']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.portfolio.optimization)['mean-variance-efficient']['subset-resampling-based']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['mean-variance-efficient']['subset-resampling-based']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['mean-variance-efficient']['subset-resampling-based']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostPortfolioOptimizationMeanVarianceEfficientSubsetResamplingBasedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.optimization['mean-variance-efficient'][
        'subset-resampling-based'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioOptimizationMeanVarianceEfficientSubsetResamplingBased<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.portfolio.optimization)['mean-variance-efficient']['subset-resampling-based']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.portfolio.optimization)['mean-variance-efficient']['subset-resampling-based']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.optimization)['mean-variance-efficient']['subset-resampling-based']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['mean-variance-efficient']['subset-resampling-based']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostPortfolioOptimizationMeanVarianceEfficientSubsetResamplingBasedMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioOptimizationMinimumCorrelationMutationKey() {
  return ['portfolio', '/portfolio/optimization/minimum-correlation', 'POST'] as const
}

export function getPostPortfolioOptimizationMinimumCorrelationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['minimum-correlation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.optimization)['minimum-correlation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.portfolio.optimization)['minimum-correlation']['post']>[0]
      options?: Parameters<(typeof client.portfolio.optimization)['minimum-correlation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioOptimizationMinimumCorrelationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.optimization['minimum-correlation'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioOptimizationMinimumCorrelation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['minimum-correlation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.portfolio.optimization)['minimum-correlation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.optimization)['minimum-correlation']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['minimum-correlation']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioOptimizationMinimumCorrelationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioOptimizationMinimumUlcerIndexMutationKey() {
  return ['portfolio', '/portfolio/optimization/minimum-ulcer-index', 'POST'] as const
}

export function getPostPortfolioOptimizationMinimumUlcerIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['minimum-ulcer-index']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.optimization)['minimum-ulcer-index']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.portfolio.optimization)['minimum-ulcer-index']['post']>[0]
      options?: Parameters<(typeof client.portfolio.optimization)['minimum-ulcer-index']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioOptimizationMinimumUlcerIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.optimization['minimum-ulcer-index'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioOptimizationMinimumUlcerIndex<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['minimum-ulcer-index']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.portfolio.optimization)['minimum-ulcer-index']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.optimization)['minimum-ulcer-index']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['minimum-ulcer-index']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioOptimizationMinimumUlcerIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioOptimizationMinimumVarianceMutationKey() {
  return ['portfolio', '/portfolio/optimization/minimum-variance', 'POST'] as const
}

export function getPostPortfolioOptimizationMinimumVarianceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['minimum-variance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.optimization)['minimum-variance']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.portfolio.optimization)['minimum-variance']['post']>[0]
      options?: Parameters<(typeof client.portfolio.optimization)['minimum-variance']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioOptimizationMinimumVarianceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.optimization['minimum-variance'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioOptimizationMinimumVariance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['minimum-variance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.portfolio.optimization)['minimum-variance']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.portfolio.optimization)['minimum-variance']['post']>[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['minimum-variance']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioOptimizationMinimumVarianceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioOptimizationMinimumVarianceDiversifiedMutationKey() {
  return ['portfolio', '/portfolio/optimization/minimum-variance/diversified', 'POST'] as const
}

export function getPostPortfolioOptimizationMinimumVarianceDiversifiedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['minimum-variance']['diversified']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.portfolio.optimization)['minimum-variance']['diversified']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['minimum-variance']['diversified']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['minimum-variance']['diversified']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioOptimizationMinimumVarianceDiversifiedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.optimization[
        'minimum-variance'
      ].diversified.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioOptimizationMinimumVarianceDiversified<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['minimum-variance']['diversified']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.portfolio.optimization)['minimum-variance']['diversified']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.optimization)['minimum-variance']['diversified']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['minimum-variance']['diversified']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioOptimizationMinimumVarianceDiversifiedMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioOptimizationMinimumVarianceSubsetResamplingBasedMutationKey() {
  return [
    'portfolio',
    '/portfolio/optimization/minimum-variance/subset-resampling-based',
    'POST',
  ] as const
}

export function getPostPortfolioOptimizationMinimumVarianceSubsetResamplingBasedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.portfolio.optimization)['minimum-variance']['subset-resampling-based']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.portfolio.optimization)['minimum-variance']['subset-resampling-based']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['minimum-variance']['subset-resampling-based']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['minimum-variance']['subset-resampling-based']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioOptimizationMinimumVarianceSubsetResamplingBasedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.optimization['minimum-variance'][
        'subset-resampling-based'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioOptimizationMinimumVarianceSubsetResamplingBased<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.portfolio.optimization)['minimum-variance']['subset-resampling-based']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.portfolio.optimization)['minimum-variance']['subset-resampling-based']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.optimization)['minimum-variance']['subset-resampling-based']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['minimum-variance']['subset-resampling-based']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostPortfolioOptimizationMinimumVarianceSubsetResamplingBasedMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioOptimizationMostDiversifiedMutationKey() {
  return ['portfolio', '/portfolio/optimization/most-diversified', 'POST'] as const
}

export function getPostPortfolioOptimizationMostDiversifiedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['most-diversified']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.optimization)['most-diversified']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.portfolio.optimization)['most-diversified']['post']>[0]
      options?: Parameters<(typeof client.portfolio.optimization)['most-diversified']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioOptimizationMostDiversifiedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.optimization['most-diversified'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioOptimizationMostDiversified<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['most-diversified']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.portfolio.optimization)['most-diversified']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.portfolio.optimization)['most-diversified']['post']>[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['most-diversified']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioOptimizationMostDiversifiedMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioSimulationRebalancingDriftWeightMutationKey() {
  return ['portfolio', '/portfolio/simulation/rebalancing/drift-weight', 'POST'] as const
}

export function getPostPortfolioSimulationRebalancingDriftWeightMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.simulation.rebalancing)['drift-weight']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.simulation.rebalancing)['drift-weight']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.portfolio.simulation.rebalancing)['drift-weight']['post']>[0]
      options?: Parameters<
        (typeof client.portfolio.simulation.rebalancing)['drift-weight']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioSimulationRebalancingDriftWeightMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.simulation.rebalancing['drift-weight'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioSimulationRebalancingDriftWeight<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.simulation.rebalancing)['drift-weight']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.portfolio.simulation.rebalancing)['drift-weight']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.simulation.rebalancing)['drift-weight']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.simulation.rebalancing)['drift-weight']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioSimulationRebalancingDriftWeightMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioSimulationRebalancingFixedWeightMutationKey() {
  return ['portfolio', '/portfolio/simulation/rebalancing/fixed-weight', 'POST'] as const
}

export function getPostPortfolioSimulationRebalancingFixedWeightMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.simulation.rebalancing)['fixed-weight']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.simulation.rebalancing)['fixed-weight']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.portfolio.simulation.rebalancing)['fixed-weight']['post']>[0]
      options?: Parameters<
        (typeof client.portfolio.simulation.rebalancing)['fixed-weight']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioSimulationRebalancingFixedWeightMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.simulation.rebalancing['fixed-weight'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioSimulationRebalancingFixedWeight<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.simulation.rebalancing)['fixed-weight']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.portfolio.simulation.rebalancing)['fixed-weight']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.simulation.rebalancing)['fixed-weight']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.simulation.rebalancing)['fixed-weight']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioSimulationRebalancingFixedWeightMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPortfolioSimulationRebalancingRandomWeightMutationKey() {
  return ['portfolio', '/portfolio/simulation/rebalancing/random-weight', 'POST'] as const
}

export function getPostPortfolioSimulationRebalancingRandomWeightMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.simulation.rebalancing)['random-weight']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.portfolio.simulation.rebalancing)['random-weight']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.portfolio.simulation.rebalancing)['random-weight']['post']>[0]
      options?: Parameters<
        (typeof client.portfolio.simulation.rebalancing)['random-weight']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfolioSimulationRebalancingRandomWeightMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolio.simulation.rebalancing['random-weight'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostPortfolioSimulationRebalancingRandomWeight<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.simulation.rebalancing)['random-weight']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.portfolio.simulation.rebalancing)['random-weight']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.portfolio.simulation.rebalancing)['random-weight']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.simulation.rebalancing)['random-weight']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortfolioSimulationRebalancingRandomWeightMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
