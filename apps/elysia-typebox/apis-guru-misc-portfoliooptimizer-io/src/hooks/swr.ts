import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostAssetsAnalysisAbsorptionRatioKey() {
  return ['assets', '/assets/analysis/absorption-ratio', 'POST'] as const
}

export function usePostAssetsAnalysisAbsorptionRatio<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.assets.analysis)['absorption-ratio']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.assets.analysis)['absorption-ratio']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.assets.analysis)['absorption-ratio']['post']>[0]
      options?: Parameters<(typeof client.assets.analysis)['absorption-ratio']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetsAnalysisAbsorptionRatioKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.assets.analysis)['absorption-ratio']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.assets.analysis)['absorption-ratio']['post']>[0]
        options?: Parameters<(typeof client.assets.analysis)['absorption-ratio']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.assets.analysis)['absorption-ratio']['post']>[0]
            options?: Parameters<(typeof client.assets.analysis)['absorption-ratio']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.assets.analysis['absorption-ratio'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssetsAnalysisTurbulenceIndexKey() {
  return ['assets', '/assets/analysis/turbulence-index', 'POST'] as const
}

export function usePostAssetsAnalysisTurbulenceIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.assets.analysis)['turbulence-index']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.assets.analysis)['turbulence-index']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.assets.analysis)['turbulence-index']['post']>[0]
      options?: Parameters<(typeof client.assets.analysis)['turbulence-index']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetsAnalysisTurbulenceIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.assets.analysis)['turbulence-index']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.assets.analysis)['turbulence-index']['post']>[0]
        options?: Parameters<(typeof client.assets.analysis)['turbulence-index']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.assets.analysis)['turbulence-index']['post']>[0]
            options?: Parameters<(typeof client.assets.analysis)['turbulence-index']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.assets.analysis['turbulence-index'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssetsCorrelationMatrixKey() {
  return ['assets', '/assets/correlation/matrix', 'POST'] as const
}

export function usePostAssetsCorrelationMatrix<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.correlation.matrix.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.assets.correlation.matrix.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.assets.correlation.matrix.post>[0]
      options?: Parameters<typeof client.assets.correlation.matrix.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetsCorrelationMatrixKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.assets.correlation.matrix.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.assets.correlation.matrix.post>[0]
        options?: Parameters<typeof client.assets.correlation.matrix.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.assets.correlation.matrix.post>[0]
            options?: Parameters<typeof client.assets.correlation.matrix.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.assets.correlation.matrix.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssetsCorrelationMatrixBoundsKey() {
  return ['assets', '/assets/correlation/matrix/bounds', 'POST'] as const
}

export function usePostAssetsCorrelationMatrixBounds<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.correlation.matrix.bounds.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.assets.correlation.matrix.bounds.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.assets.correlation.matrix.bounds.post>[0]
      options?: Parameters<typeof client.assets.correlation.matrix.bounds.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetsCorrelationMatrixBoundsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.assets.correlation.matrix.bounds.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.assets.correlation.matrix.bounds.post>[0]
        options?: Parameters<typeof client.assets.correlation.matrix.bounds.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.assets.correlation.matrix.bounds.post>[0]
            options?: Parameters<typeof client.assets.correlation.matrix.bounds.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.assets.correlation.matrix.bounds.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssetsCorrelationMatrixDenoisedKey() {
  return ['assets', '/assets/correlation/matrix/denoised', 'POST'] as const
}

export function usePostAssetsCorrelationMatrixDenoised<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.correlation.matrix.denoised.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.assets.correlation.matrix.denoised.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.assets.correlation.matrix.denoised.post>[0]
      options?: Parameters<typeof client.assets.correlation.matrix.denoised.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetsCorrelationMatrixDenoisedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.assets.correlation.matrix.denoised.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.assets.correlation.matrix.denoised.post>[0]
        options?: Parameters<typeof client.assets.correlation.matrix.denoised.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.assets.correlation.matrix.denoised.post>[0]
            options?: Parameters<typeof client.assets.correlation.matrix.denoised.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.assets.correlation.matrix.denoised.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssetsCorrelationMatrixDistanceKey() {
  return ['assets', '/assets/correlation/matrix/distance', 'POST'] as const
}

export function usePostAssetsCorrelationMatrixDistance<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.correlation.matrix.distance.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.assets.correlation.matrix.distance.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.assets.correlation.matrix.distance.post>[0]
      options?: Parameters<typeof client.assets.correlation.matrix.distance.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetsCorrelationMatrixDistanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.assets.correlation.matrix.distance.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.assets.correlation.matrix.distance.post>[0]
        options?: Parameters<typeof client.assets.correlation.matrix.distance.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.assets.correlation.matrix.distance.post>[0]
            options?: Parameters<typeof client.assets.correlation.matrix.distance.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.assets.correlation.matrix.distance.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssetsCorrelationMatrixEffectiveRankKey() {
  return ['assets', '/assets/correlation/matrix/effective-rank', 'POST'] as const
}

export function usePostAssetsCorrelationMatrixEffectiveRank<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.assets.correlation.matrix)['effective-rank']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.assets.correlation.matrix)['effective-rank']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.assets.correlation.matrix)['effective-rank']['post']>[0]
      options?: Parameters<(typeof client.assets.correlation.matrix)['effective-rank']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetsCorrelationMatrixEffectiveRankKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.assets.correlation.matrix)['effective-rank']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.assets.correlation.matrix)['effective-rank']['post']>[0]
        options?: Parameters<(typeof client.assets.correlation.matrix)['effective-rank']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.assets.correlation.matrix)['effective-rank']['post']>[0]
            options?: Parameters<
              (typeof client.assets.correlation.matrix)['effective-rank']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.assets.correlation.matrix['effective-rank'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssetsCorrelationMatrixInformativenessKey() {
  return ['assets', '/assets/correlation/matrix/informativeness', 'POST'] as const
}

export function usePostAssetsCorrelationMatrixInformativeness<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.correlation.matrix.informativeness.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.assets.correlation.matrix.informativeness.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.assets.correlation.matrix.informativeness.post>[0]
      options?: Parameters<typeof client.assets.correlation.matrix.informativeness.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetsCorrelationMatrixInformativenessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.assets.correlation.matrix.informativeness.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.assets.correlation.matrix.informativeness.post>[0]
        options?: Parameters<typeof client.assets.correlation.matrix.informativeness.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.assets.correlation.matrix.informativeness.post>[0]
            options?: Parameters<typeof client.assets.correlation.matrix.informativeness.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.assets.correlation.matrix.informativeness.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssetsCorrelationMatrixNearestKey() {
  return ['assets', '/assets/correlation/matrix/nearest', 'POST'] as const
}

export function usePostAssetsCorrelationMatrixNearest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.correlation.matrix.nearest.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.assets.correlation.matrix.nearest.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.assets.correlation.matrix.nearest.post>[0]
      options?: Parameters<typeof client.assets.correlation.matrix.nearest.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetsCorrelationMatrixNearestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.assets.correlation.matrix.nearest.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.assets.correlation.matrix.nearest.post>[0]
        options?: Parameters<typeof client.assets.correlation.matrix.nearest.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.assets.correlation.matrix.nearest.post>[0]
            options?: Parameters<typeof client.assets.correlation.matrix.nearest.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.assets.correlation.matrix.nearest.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssetsCorrelationMatrixRandomKey() {
  return ['assets', '/assets/correlation/matrix/random', 'POST'] as const
}

export function usePostAssetsCorrelationMatrixRandom<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.correlation.matrix.random.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.assets.correlation.matrix.random.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.assets.correlation.matrix.random.post>[0]
      options?: Parameters<typeof client.assets.correlation.matrix.random.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetsCorrelationMatrixRandomKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.assets.correlation.matrix.random.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.assets.correlation.matrix.random.post>[0]
        options?: Parameters<typeof client.assets.correlation.matrix.random.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.assets.correlation.matrix.random.post>[0]
            options?: Parameters<typeof client.assets.correlation.matrix.random.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.assets.correlation.matrix.random.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssetsCorrelationMatrixShrinkageKey() {
  return ['assets', '/assets/correlation/matrix/shrinkage', 'POST'] as const
}

export function usePostAssetsCorrelationMatrixShrinkage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.correlation.matrix.shrinkage.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.assets.correlation.matrix.shrinkage.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.assets.correlation.matrix.shrinkage.post>[0]
      options?: Parameters<typeof client.assets.correlation.matrix.shrinkage.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetsCorrelationMatrixShrinkageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.assets.correlation.matrix.shrinkage.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.assets.correlation.matrix.shrinkage.post>[0]
        options?: Parameters<typeof client.assets.correlation.matrix.shrinkage.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.assets.correlation.matrix.shrinkage.post>[0]
            options?: Parameters<typeof client.assets.correlation.matrix.shrinkage.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.assets.correlation.matrix.shrinkage.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssetsCorrelationMatrixTheoryImpliedKey() {
  return ['assets', '/assets/correlation/matrix/theory-implied', 'POST'] as const
}

export function usePostAssetsCorrelationMatrixTheoryImplied<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.assets.correlation.matrix)['theory-implied']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.assets.correlation.matrix)['theory-implied']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.assets.correlation.matrix)['theory-implied']['post']>[0]
      options?: Parameters<(typeof client.assets.correlation.matrix)['theory-implied']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetsCorrelationMatrixTheoryImpliedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.assets.correlation.matrix)['theory-implied']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.assets.correlation.matrix)['theory-implied']['post']>[0]
        options?: Parameters<(typeof client.assets.correlation.matrix)['theory-implied']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.assets.correlation.matrix)['theory-implied']['post']>[0]
            options?: Parameters<
              (typeof client.assets.correlation.matrix)['theory-implied']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.assets.correlation.matrix['theory-implied'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssetsCorrelationMatrixValidationKey() {
  return ['assets', '/assets/correlation/matrix/validation', 'POST'] as const
}

export function usePostAssetsCorrelationMatrixValidation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.correlation.matrix.validation.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.assets.correlation.matrix.validation.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.assets.correlation.matrix.validation.post>[0]
      options?: Parameters<typeof client.assets.correlation.matrix.validation.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetsCorrelationMatrixValidationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.assets.correlation.matrix.validation.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.assets.correlation.matrix.validation.post>[0]
        options?: Parameters<typeof client.assets.correlation.matrix.validation.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.assets.correlation.matrix.validation.post>[0]
            options?: Parameters<typeof client.assets.correlation.matrix.validation.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.assets.correlation.matrix.validation.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssetsCovarianceMatrixKey() {
  return ['assets', '/assets/covariance/matrix', 'POST'] as const
}

export function usePostAssetsCovarianceMatrix<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.covariance.matrix.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.assets.covariance.matrix.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.assets.covariance.matrix.post>[0]
      options?: Parameters<typeof client.assets.covariance.matrix.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetsCovarianceMatrixKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.assets.covariance.matrix.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.assets.covariance.matrix.post>[0]
        options?: Parameters<typeof client.assets.covariance.matrix.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.assets.covariance.matrix.post>[0]
            options?: Parameters<typeof client.assets.covariance.matrix.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.assets.covariance.matrix.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssetsCovarianceMatrixEffectiveRankKey() {
  return ['assets', '/assets/covariance/matrix/effective-rank', 'POST'] as const
}

export function usePostAssetsCovarianceMatrixEffectiveRank<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.assets.covariance.matrix)['effective-rank']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.assets.covariance.matrix)['effective-rank']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.assets.covariance.matrix)['effective-rank']['post']>[0]
      options?: Parameters<(typeof client.assets.covariance.matrix)['effective-rank']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetsCovarianceMatrixEffectiveRankKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.assets.covariance.matrix)['effective-rank']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.assets.covariance.matrix)['effective-rank']['post']>[0]
        options?: Parameters<(typeof client.assets.covariance.matrix)['effective-rank']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.assets.covariance.matrix)['effective-rank']['post']>[0]
            options?: Parameters<
              (typeof client.assets.covariance.matrix)['effective-rank']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.assets.covariance.matrix['effective-rank'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssetsCovarianceMatrixExponentiallyWeightedKey() {
  return ['assets', '/assets/covariance/matrix/exponentially-weighted', 'POST'] as const
}

export function usePostAssetsCovarianceMatrixExponentiallyWeighted<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.assets.covariance.matrix)['exponentially-weighted']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.assets.covariance.matrix)['exponentially-weighted']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.assets.covariance.matrix)['exponentially-weighted']['post']
      >[0]
      options?: Parameters<
        (typeof client.assets.covariance.matrix)['exponentially-weighted']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetsCovarianceMatrixExponentiallyWeightedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.assets.covariance.matrix)['exponentially-weighted']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.assets.covariance.matrix)['exponentially-weighted']['post']
        >[0]
        options?: Parameters<
          (typeof client.assets.covariance.matrix)['exponentially-weighted']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.assets.covariance.matrix)['exponentially-weighted']['post']
            >[0]
            options?: Parameters<
              (typeof client.assets.covariance.matrix)['exponentially-weighted']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.assets.covariance.matrix[
          'exponentially-weighted'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssetsCovarianceMatrixValidationKey() {
  return ['assets', '/assets/covariance/matrix/validation', 'POST'] as const
}

export function usePostAssetsCovarianceMatrixValidation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.covariance.matrix.validation.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.assets.covariance.matrix.validation.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.assets.covariance.matrix.validation.post>[0]
      options?: Parameters<typeof client.assets.covariance.matrix.validation.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetsCovarianceMatrixValidationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.assets.covariance.matrix.validation.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.assets.covariance.matrix.validation.post>[0]
        options?: Parameters<typeof client.assets.covariance.matrix.validation.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.assets.covariance.matrix.validation.post>[0]
            options?: Parameters<typeof client.assets.covariance.matrix.validation.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.assets.covariance.matrix.validation.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssetsKurtosisKey() {
  return ['assets', '/assets/kurtosis', 'POST'] as const
}

export function usePostAssetsKurtosis<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.kurtosis.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.assets.kurtosis.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.assets.kurtosis.post>[0]
      options?: Parameters<typeof client.assets.kurtosis.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetsKurtosisKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.assets.kurtosis.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.assets.kurtosis.post>[0]
        options?: Parameters<typeof client.assets.kurtosis.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.assets.kurtosis.post>[0]
            options?: Parameters<typeof client.assets.kurtosis.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.assets.kurtosis.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssetsPricesAdjustedKey() {
  return ['assets', '/assets/prices/adjusted', 'POST'] as const
}

export function usePostAssetsPricesAdjusted<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.prices.adjusted.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.assets.prices.adjusted.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.assets.prices.adjusted.post>[0]
      options?: Parameters<typeof client.assets.prices.adjusted.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetsPricesAdjustedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.assets.prices.adjusted.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.assets.prices.adjusted.post>[0]
        options?: Parameters<typeof client.assets.prices.adjusted.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.assets.prices.adjusted.post>[0]
            options?: Parameters<typeof client.assets.prices.adjusted.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.assets.prices.adjusted.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssetsPricesAdjustedForwardKey() {
  return ['assets', '/assets/prices/adjusted/forward', 'POST'] as const
}

export function usePostAssetsPricesAdjustedForward<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.prices.adjusted.forward.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.assets.prices.adjusted.forward.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.assets.prices.adjusted.forward.post>[0]
      options?: Parameters<typeof client.assets.prices.adjusted.forward.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetsPricesAdjustedForwardKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.assets.prices.adjusted.forward.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.assets.prices.adjusted.forward.post>[0]
        options?: Parameters<typeof client.assets.prices.adjusted.forward.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.assets.prices.adjusted.forward.post>[0]
            options?: Parameters<typeof client.assets.prices.adjusted.forward.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.assets.prices.adjusted.forward.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssetsReturnsKey() {
  return ['assets', '/assets/returns', 'POST'] as const
}

export function usePostAssetsReturns<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.returns.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.assets.returns.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.assets.returns.post>[0]
      options?: Parameters<typeof client.assets.returns.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetsReturnsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.assets.returns.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.assets.returns.post>[0]
        options?: Parameters<typeof client.assets.returns.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.assets.returns.post>[0]
            options?: Parameters<typeof client.assets.returns.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.assets.returns.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssetsReturnsAverageKey() {
  return ['assets', '/assets/returns/average', 'POST'] as const
}

export function usePostAssetsReturnsAverage<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.returns.average.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.assets.returns.average.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.assets.returns.average.post>[0]
      options?: Parameters<typeof client.assets.returns.average.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetsReturnsAverageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.assets.returns.average.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.assets.returns.average.post>[0]
        options?: Parameters<typeof client.assets.returns.average.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.assets.returns.average.post>[0]
            options?: Parameters<typeof client.assets.returns.average.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.assets.returns.average.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssetsReturnsSimulationBootstrapKey() {
  return ['assets', '/assets/returns/simulation/bootstrap', 'POST'] as const
}

export function usePostAssetsReturnsSimulationBootstrap<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assets.returns.simulation.bootstrap.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.assets.returns.simulation.bootstrap.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.assets.returns.simulation.bootstrap.post>[0]
      options?: Parameters<typeof client.assets.returns.simulation.bootstrap.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetsReturnsSimulationBootstrapKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.assets.returns.simulation.bootstrap.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.assets.returns.simulation.bootstrap.post>[0]
        options?: Parameters<typeof client.assets.returns.simulation.bootstrap.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.assets.returns.simulation.bootstrap.post>[0]
            options?: Parameters<typeof client.assets.returns.simulation.bootstrap.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.assets.returns.simulation.bootstrap.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssetsSkewnessKey() {
  return ['assets', '/assets/skewness', 'POST'] as const
}

export function usePostAssetsSkewness<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.skewness.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.assets.skewness.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.assets.skewness.post>[0]
      options?: Parameters<typeof client.assets.skewness.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetsSkewnessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.assets.skewness.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.assets.skewness.post>[0]
        options?: Parameters<typeof client.assets.skewness.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.assets.skewness.post>[0]
            options?: Parameters<typeof client.assets.skewness.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.assets.skewness.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssetsVarianceKey() {
  return ['assets', '/assets/variance', 'POST'] as const
}

export function usePostAssetsVariance<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.variance.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.assets.variance.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.assets.variance.post>[0]
      options?: Parameters<typeof client.assets.variance.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetsVarianceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.assets.variance.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.assets.variance.post>[0]
        options?: Parameters<typeof client.assets.variance.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.assets.variance.post>[0]
            options?: Parameters<typeof client.assets.variance.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.assets.variance.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssetsVolatilityKey() {
  return ['assets', '/assets/volatility', 'POST'] as const
}

export function usePostAssetsVolatility<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.volatility.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.assets.volatility.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.assets.volatility.post>[0]
      options?: Parameters<typeof client.assets.volatility.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetsVolatilityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.assets.volatility.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.assets.volatility.post>[0]
        options?: Parameters<typeof client.assets.volatility.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.assets.volatility.post>[0]
            options?: Parameters<typeof client.assets.volatility.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.assets.volatility.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFactorsResidualizationKey() {
  return ['factors', '/factors/residualization', 'POST'] as const
}

export function usePostFactorsResidualization<
  TError = Exclude<Awaited<ReturnType<typeof client.factors.residualization.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.factors.residualization.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.factors.residualization.post>[0]
      options?: Parameters<typeof client.factors.residualization.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFactorsResidualizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.factors.residualization.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.factors.residualization.post>[0]
        options?: Parameters<typeof client.factors.residualization.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.factors.residualization.post>[0]
            options?: Parameters<typeof client.factors.residualization.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.factors.residualization.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioAnalysisAlphaKey() {
  return ['portfolio', '/portfolio/analysis/alpha', 'POST'] as const
}

export function usePostPortfolioAnalysisAlpha<
  TError = Exclude<Awaited<ReturnType<typeof client.portfolio.analysis.alpha.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.portfolio.analysis.alpha.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.portfolio.analysis.alpha.post>[0]
      options?: Parameters<typeof client.portfolio.analysis.alpha.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioAnalysisAlphaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.portfolio.analysis.alpha.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.portfolio.analysis.alpha.post>[0]
        options?: Parameters<typeof client.portfolio.analysis.alpha.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.portfolio.analysis.alpha.post>[0]
            options?: Parameters<typeof client.portfolio.analysis.alpha.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.analysis.alpha.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioAnalysisBetaKey() {
  return ['portfolio', '/portfolio/analysis/beta', 'POST'] as const
}

export function usePostPortfolioAnalysisBeta<
  TError = Exclude<Awaited<ReturnType<typeof client.portfolio.analysis.beta.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.portfolio.analysis.beta.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.portfolio.analysis.beta.post>[0]
      options?: Parameters<typeof client.portfolio.analysis.beta.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioAnalysisBetaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.portfolio.analysis.beta.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.portfolio.analysis.beta.post>[0]
        options?: Parameters<typeof client.portfolio.analysis.beta.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.portfolio.analysis.beta.post>[0]
            options?: Parameters<typeof client.portfolio.analysis.beta.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.analysis.beta.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioAnalysisConditionalValueAtRiskKey() {
  return ['portfolio', '/portfolio/analysis/conditional-value-at-risk', 'POST'] as const
}

export function usePostPortfolioAnalysisConditionalValueAtRisk<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.analysis)['conditional-value-at-risk']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.analysis)['conditional-value-at-risk']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.portfolio.analysis)['conditional-value-at-risk']['post']>[0]
      options?: Parameters<
        (typeof client.portfolio.analysis)['conditional-value-at-risk']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioAnalysisConditionalValueAtRiskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.portfolio.analysis)['conditional-value-at-risk']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.portfolio.analysis)['conditional-value-at-risk']['post']>[0]
        options?: Parameters<
          (typeof client.portfolio.analysis)['conditional-value-at-risk']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.analysis)['conditional-value-at-risk']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.analysis)['conditional-value-at-risk']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.analysis['conditional-value-at-risk'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioAnalysisContributionsReturnKey() {
  return ['portfolio', '/portfolio/analysis/contributions/return', 'POST'] as const
}

export function usePostPortfolioAnalysisContributionsReturn<
  TError = Exclude<
    Awaited<ReturnType<typeof client.portfolio.analysis.contributions.return.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.portfolio.analysis.contributions.return.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.portfolio.analysis.contributions.return.post>[0]
      options?: Parameters<typeof client.portfolio.analysis.contributions.return.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioAnalysisContributionsReturnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.portfolio.analysis.contributions.return.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.portfolio.analysis.contributions.return.post>[0]
        options?: Parameters<typeof client.portfolio.analysis.contributions.return.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.portfolio.analysis.contributions.return.post>[0]
            options?: Parameters<typeof client.portfolio.analysis.contributions.return.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.analysis.contributions.return.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioAnalysisContributionsRiskKey() {
  return ['portfolio', '/portfolio/analysis/contributions/risk', 'POST'] as const
}

export function usePostPortfolioAnalysisContributionsRisk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.portfolio.analysis.contributions.risk.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.portfolio.analysis.contributions.risk.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.portfolio.analysis.contributions.risk.post>[0]
      options?: Parameters<typeof client.portfolio.analysis.contributions.risk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioAnalysisContributionsRiskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.portfolio.analysis.contributions.risk.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.portfolio.analysis.contributions.risk.post>[0]
        options?: Parameters<typeof client.portfolio.analysis.contributions.risk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.portfolio.analysis.contributions.risk.post>[0]
            options?: Parameters<typeof client.portfolio.analysis.contributions.risk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.analysis.contributions.risk.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioAnalysisCorrelationSpectrumKey() {
  return ['portfolio', '/portfolio/analysis/correlation-spectrum', 'POST'] as const
}

export function usePostPortfolioAnalysisCorrelationSpectrum<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.analysis)['correlation-spectrum']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.analysis)['correlation-spectrum']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.portfolio.analysis)['correlation-spectrum']['post']>[0]
      options?: Parameters<(typeof client.portfolio.analysis)['correlation-spectrum']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioAnalysisCorrelationSpectrumKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.portfolio.analysis)['correlation-spectrum']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.portfolio.analysis)['correlation-spectrum']['post']>[0]
        options?: Parameters<(typeof client.portfolio.analysis)['correlation-spectrum']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.portfolio.analysis)['correlation-spectrum']['post']>[0]
            options?: Parameters<
              (typeof client.portfolio.analysis)['correlation-spectrum']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.analysis['correlation-spectrum'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioAnalysisDiversificationRatioKey() {
  return ['portfolio', '/portfolio/analysis/diversification-ratio', 'POST'] as const
}

export function usePostPortfolioAnalysisDiversificationRatio<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.analysis)['diversification-ratio']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.analysis)['diversification-ratio']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.portfolio.analysis)['diversification-ratio']['post']>[0]
      options?: Parameters<(typeof client.portfolio.analysis)['diversification-ratio']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioAnalysisDiversificationRatioKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.portfolio.analysis)['diversification-ratio']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.portfolio.analysis)['diversification-ratio']['post']>[0]
        options?: Parameters<(typeof client.portfolio.analysis)['diversification-ratio']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.portfolio.analysis)['diversification-ratio']['post']>[0]
            options?: Parameters<
              (typeof client.portfolio.analysis)['diversification-ratio']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.analysis['diversification-ratio'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioAnalysisDrawdownsKey() {
  return ['portfolio', '/portfolio/analysis/drawdowns', 'POST'] as const
}

export function usePostPortfolioAnalysisDrawdowns<
  TError = Exclude<
    Awaited<ReturnType<typeof client.portfolio.analysis.drawdowns.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.portfolio.analysis.drawdowns.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.portfolio.analysis.drawdowns.post>[0]
      options?: Parameters<typeof client.portfolio.analysis.drawdowns.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioAnalysisDrawdownsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.portfolio.analysis.drawdowns.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.portfolio.analysis.drawdowns.post>[0]
        options?: Parameters<typeof client.portfolio.analysis.drawdowns.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.portfolio.analysis.drawdowns.post>[0]
            options?: Parameters<typeof client.portfolio.analysis.drawdowns.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.analysis.drawdowns.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioAnalysisEffectiveNumberOfBetsKey() {
  return ['portfolio', '/portfolio/analysis/effective-number-of-bets', 'POST'] as const
}

export function usePostPortfolioAnalysisEffectiveNumberOfBets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.analysis)['effective-number-of-bets']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.analysis)['effective-number-of-bets']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.portfolio.analysis)['effective-number-of-bets']['post']>[0]
      options?: Parameters<
        (typeof client.portfolio.analysis)['effective-number-of-bets']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioAnalysisEffectiveNumberOfBetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.portfolio.analysis)['effective-number-of-bets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.portfolio.analysis)['effective-number-of-bets']['post']>[0]
        options?: Parameters<
          (typeof client.portfolio.analysis)['effective-number-of-bets']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.analysis)['effective-number-of-bets']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.analysis)['effective-number-of-bets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.analysis['effective-number-of-bets'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioAnalysisFactorsExposuresKey() {
  return ['portfolio', '/portfolio/analysis/factors/exposures', 'POST'] as const
}

export function usePostPortfolioAnalysisFactorsExposures<
  TError = Exclude<
    Awaited<ReturnType<typeof client.portfolio.analysis.factors.exposures.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.portfolio.analysis.factors.exposures.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.portfolio.analysis.factors.exposures.post>[0]
      options?: Parameters<typeof client.portfolio.analysis.factors.exposures.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioAnalysisFactorsExposuresKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.portfolio.analysis.factors.exposures.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.portfolio.analysis.factors.exposures.post>[0]
        options?: Parameters<typeof client.portfolio.analysis.factors.exposures.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.portfolio.analysis.factors.exposures.post>[0]
            options?: Parameters<typeof client.portfolio.analysis.factors.exposures.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.analysis.factors.exposures.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioAnalysisMeanVarianceEfficientFrontierKey() {
  return ['portfolio', '/portfolio/analysis/mean-variance/efficient-frontier', 'POST'] as const
}

export function usePostPortfolioAnalysisMeanVarianceEfficientFrontier<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.analysis)['mean-variance']['efficient-frontier']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.portfolio.analysis)['mean-variance']['efficient-frontier']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.portfolio.analysis)['mean-variance']['efficient-frontier']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.analysis)['mean-variance']['efficient-frontier']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioAnalysisMeanVarianceEfficientFrontierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.portfolio.analysis)['mean-variance']['efficient-frontier']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.portfolio.analysis)['mean-variance']['efficient-frontier']['post']
        >[0]
        options?: Parameters<
          (typeof client.portfolio.analysis)['mean-variance']['efficient-frontier']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.analysis)['mean-variance']['efficient-frontier']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.analysis)['mean-variance']['efficient-frontier']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.analysis['mean-variance'][
          'efficient-frontier'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioAnalysisMeanVarianceMinimumVarianceFrontierKey() {
  return [
    'portfolio',
    '/portfolio/analysis/mean-variance/minimum-variance-frontier',
    'POST',
  ] as const
}

export function usePostPortfolioAnalysisMeanVarianceMinimumVarianceFrontier<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.portfolio.analysis)['mean-variance']['minimum-variance-frontier']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.portfolio.analysis)['mean-variance']['minimum-variance-frontier']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.portfolio.analysis)['mean-variance']['minimum-variance-frontier']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.analysis)['mean-variance']['minimum-variance-frontier']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioAnalysisMeanVarianceMinimumVarianceFrontierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.portfolio.analysis)['mean-variance']['minimum-variance-frontier']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.portfolio.analysis)['mean-variance']['minimum-variance-frontier']['post']
        >[0]
        options?: Parameters<
          (typeof client.portfolio.analysis)['mean-variance']['minimum-variance-frontier']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.analysis)['mean-variance']['minimum-variance-frontier']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.analysis)['mean-variance']['minimum-variance-frontier']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.analysis['mean-variance'][
          'minimum-variance-frontier'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioAnalysisReturnKey() {
  return ['portfolio', '/portfolio/analysis/return', 'POST'] as const
}

export function usePostPortfolioAnalysisReturn<
  TError = Exclude<
    Awaited<ReturnType<typeof client.portfolio.analysis.return.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.portfolio.analysis.return.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.portfolio.analysis.return.post>[0]
      options?: Parameters<typeof client.portfolio.analysis.return.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioAnalysisReturnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.portfolio.analysis.return.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.portfolio.analysis.return.post>[0]
        options?: Parameters<typeof client.portfolio.analysis.return.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.portfolio.analysis.return.post>[0]
            options?: Parameters<typeof client.portfolio.analysis.return.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.analysis.return.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioAnalysisReturnsAverageKey() {
  return ['portfolio', '/portfolio/analysis/returns/average', 'POST'] as const
}

export function usePostPortfolioAnalysisReturnsAverage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.portfolio.analysis.returns.average.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.portfolio.analysis.returns.average.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.portfolio.analysis.returns.average.post>[0]
      options?: Parameters<typeof client.portfolio.analysis.returns.average.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioAnalysisReturnsAverageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.portfolio.analysis.returns.average.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.portfolio.analysis.returns.average.post>[0]
        options?: Parameters<typeof client.portfolio.analysis.returns.average.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.portfolio.analysis.returns.average.post>[0]
            options?: Parameters<typeof client.portfolio.analysis.returns.average.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.analysis.returns.average.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioAnalysisSharpeRatioKey() {
  return ['portfolio', '/portfolio/analysis/sharpe-ratio', 'POST'] as const
}

export function usePostPortfolioAnalysisSharpeRatio<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.portfolio.analysis)['sharpe-ratio']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.analysis)['sharpe-ratio']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.portfolio.analysis)['sharpe-ratio']['post']>[0]
      options?: Parameters<(typeof client.portfolio.analysis)['sharpe-ratio']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioAnalysisSharpeRatioKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.portfolio.analysis)['sharpe-ratio']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.portfolio.analysis)['sharpe-ratio']['post']>[0]
        options?: Parameters<(typeof client.portfolio.analysis)['sharpe-ratio']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.portfolio.analysis)['sharpe-ratio']['post']>[0]
            options?: Parameters<(typeof client.portfolio.analysis)['sharpe-ratio']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.analysis['sharpe-ratio'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioAnalysisSharpeRatioBiasAdjustedKey() {
  return ['portfolio', '/portfolio/analysis/sharpe-ratio/bias-adjusted', 'POST'] as const
}

export function usePostPortfolioAnalysisSharpeRatioBiasAdjusted<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.analysis)['sharpe-ratio']['bias-adjusted']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.portfolio.analysis)['sharpe-ratio']['bias-adjusted']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.portfolio.analysis)['sharpe-ratio']['bias-adjusted']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.analysis)['sharpe-ratio']['bias-adjusted']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioAnalysisSharpeRatioBiasAdjustedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.portfolio.analysis)['sharpe-ratio']['bias-adjusted']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.portfolio.analysis)['sharpe-ratio']['bias-adjusted']['post']
        >[0]
        options?: Parameters<
          (typeof client.portfolio.analysis)['sharpe-ratio']['bias-adjusted']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.analysis)['sharpe-ratio']['bias-adjusted']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.analysis)['sharpe-ratio']['bias-adjusted']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.analysis['sharpe-ratio'][
          'bias-adjusted'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioAnalysisSharpeRatioConfidenceIntervalKey() {
  return ['portfolio', '/portfolio/analysis/sharpe-ratio/confidence-interval', 'POST'] as const
}

export function usePostPortfolioAnalysisSharpeRatioConfidenceInterval<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.analysis)['sharpe-ratio']['confidence-interval']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.portfolio.analysis)['sharpe-ratio']['confidence-interval']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.portfolio.analysis)['sharpe-ratio']['confidence-interval']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.analysis)['sharpe-ratio']['confidence-interval']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioAnalysisSharpeRatioConfidenceIntervalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.portfolio.analysis)['sharpe-ratio']['confidence-interval']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.portfolio.analysis)['sharpe-ratio']['confidence-interval']['post']
        >[0]
        options?: Parameters<
          (typeof client.portfolio.analysis)['sharpe-ratio']['confidence-interval']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.analysis)['sharpe-ratio']['confidence-interval']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.analysis)['sharpe-ratio']['confidence-interval']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.analysis['sharpe-ratio'][
          'confidence-interval'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioAnalysisSharpeRatioProbabilisticKey() {
  return ['portfolio', '/portfolio/analysis/sharpe-ratio/probabilistic', 'POST'] as const
}

export function usePostPortfolioAnalysisSharpeRatioProbabilistic<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioAnalysisSharpeRatioProbabilisticKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['post']
        >[0]
        options?: Parameters<
          (typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.analysis['sharpe-ratio'].probabilistic.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioAnalysisSharpeRatioProbabilisticMinimumTrackRecordLengthKey() {
  return [
    'portfolio',
    '/portfolio/analysis/sharpe-ratio/probabilistic/minimum-track-record-length',
    'POST',
  ] as const
}

export function usePostPortfolioAnalysisSharpeRatioProbabilisticMinimumTrackRecordLength<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['minimum-track-record-length']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['minimum-track-record-length']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['minimum-track-record-length']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['minimum-track-record-length']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostPortfolioAnalysisSharpeRatioProbabilisticMinimumTrackRecordLengthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['minimum-track-record-length']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['minimum-track-record-length']['post']
        >[0]
        options?: Parameters<
          (typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['minimum-track-record-length']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['minimum-track-record-length']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.analysis)['sharpe-ratio']['probabilistic']['minimum-track-record-length']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.analysis['sharpe-ratio'].probabilistic[
          'minimum-track-record-length'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioAnalysisTrackingErrorKey() {
  return ['portfolio', '/portfolio/analysis/tracking-error', 'POST'] as const
}

export function usePostPortfolioAnalysisTrackingError<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.portfolio.analysis)['tracking-error']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.analysis)['tracking-error']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.portfolio.analysis)['tracking-error']['post']>[0]
      options?: Parameters<(typeof client.portfolio.analysis)['tracking-error']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioAnalysisTrackingErrorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.portfolio.analysis)['tracking-error']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.portfolio.analysis)['tracking-error']['post']>[0]
        options?: Parameters<(typeof client.portfolio.analysis)['tracking-error']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.portfolio.analysis)['tracking-error']['post']>[0]
            options?: Parameters<(typeof client.portfolio.analysis)['tracking-error']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.analysis['tracking-error'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioAnalysisUlcerIndexKey() {
  return ['portfolio', '/portfolio/analysis/ulcer-index', 'POST'] as const
}

export function usePostPortfolioAnalysisUlcerIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.portfolio.analysis)['ulcer-index']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.analysis)['ulcer-index']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.portfolio.analysis)['ulcer-index']['post']>[0]
      options?: Parameters<(typeof client.portfolio.analysis)['ulcer-index']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioAnalysisUlcerIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.portfolio.analysis)['ulcer-index']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.portfolio.analysis)['ulcer-index']['post']>[0]
        options?: Parameters<(typeof client.portfolio.analysis)['ulcer-index']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.portfolio.analysis)['ulcer-index']['post']>[0]
            options?: Parameters<(typeof client.portfolio.analysis)['ulcer-index']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.analysis['ulcer-index'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioAnalysisUlcerPerformanceIndexKey() {
  return ['portfolio', '/portfolio/analysis/ulcer-performance-index', 'POST'] as const
}

export function usePostPortfolioAnalysisUlcerPerformanceIndex<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.analysis)['ulcer-performance-index']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.analysis)['ulcer-performance-index']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.portfolio.analysis)['ulcer-performance-index']['post']>[0]
      options?: Parameters<(typeof client.portfolio.analysis)['ulcer-performance-index']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioAnalysisUlcerPerformanceIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.portfolio.analysis)['ulcer-performance-index']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.portfolio.analysis)['ulcer-performance-index']['post']>[0]
        options?: Parameters<
          (typeof client.portfolio.analysis)['ulcer-performance-index']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.analysis)['ulcer-performance-index']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.analysis)['ulcer-performance-index']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.analysis['ulcer-performance-index'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioAnalysisValueAtRiskKey() {
  return ['portfolio', '/portfolio/analysis/value-at-risk', 'POST'] as const
}

export function usePostPortfolioAnalysisValueAtRisk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.portfolio.analysis)['value-at-risk']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.analysis)['value-at-risk']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.portfolio.analysis)['value-at-risk']['post']>[0]
      options?: Parameters<(typeof client.portfolio.analysis)['value-at-risk']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioAnalysisValueAtRiskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.portfolio.analysis)['value-at-risk']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.portfolio.analysis)['value-at-risk']['post']>[0]
        options?: Parameters<(typeof client.portfolio.analysis)['value-at-risk']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.portfolio.analysis)['value-at-risk']['post']>[0]
            options?: Parameters<(typeof client.portfolio.analysis)['value-at-risk']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.analysis['value-at-risk'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioAnalysisVolatilityKey() {
  return ['portfolio', '/portfolio/analysis/volatility', 'POST'] as const
}

export function usePostPortfolioAnalysisVolatility<
  TError = Exclude<
    Awaited<ReturnType<typeof client.portfolio.analysis.volatility.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.portfolio.analysis.volatility.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.portfolio.analysis.volatility.post>[0]
      options?: Parameters<typeof client.portfolio.analysis.volatility.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioAnalysisVolatilityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.portfolio.analysis.volatility.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.portfolio.analysis.volatility.post>[0]
        options?: Parameters<typeof client.portfolio.analysis.volatility.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.portfolio.analysis.volatility.post>[0]
            options?: Parameters<typeof client.portfolio.analysis.volatility.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.analysis.volatility.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioConstructionInvestableKey() {
  return ['portfolio', '/portfolio/construction/investable', 'POST'] as const
}

export function usePostPortfolioConstructionInvestable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.portfolio.construction.investable.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.portfolio.construction.investable.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.portfolio.construction.investable.post>[0]
      options?: Parameters<typeof client.portfolio.construction.investable.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioConstructionInvestableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.portfolio.construction.investable.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.portfolio.construction.investable.post>[0]
        options?: Parameters<typeof client.portfolio.construction.investable.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.portfolio.construction.investable.post>[0]
            options?: Parameters<typeof client.portfolio.construction.investable.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.construction.investable.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioConstructionMimickingKey() {
  return ['portfolio', '/portfolio/construction/mimicking', 'POST'] as const
}

export function usePostPortfolioConstructionMimicking<
  TError = Exclude<
    Awaited<ReturnType<typeof client.portfolio.construction.mimicking.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.portfolio.construction.mimicking.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.portfolio.construction.mimicking.post>[0]
      options?: Parameters<typeof client.portfolio.construction.mimicking.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioConstructionMimickingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.portfolio.construction.mimicking.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.portfolio.construction.mimicking.post>[0]
        options?: Parameters<typeof client.portfolio.construction.mimicking.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.portfolio.construction.mimicking.post>[0]
            options?: Parameters<typeof client.portfolio.construction.mimicking.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.construction.mimicking.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioConstructionRandomKey() {
  return ['portfolio', '/portfolio/construction/random', 'POST'] as const
}

export function usePostPortfolioConstructionRandom<
  TError = Exclude<
    Awaited<ReturnType<typeof client.portfolio.construction.random.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.portfolio.construction.random.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.portfolio.construction.random.post>[0]
      options?: Parameters<typeof client.portfolio.construction.random.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioConstructionRandomKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.portfolio.construction.random.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.portfolio.construction.random.post>[0]
        options?: Parameters<typeof client.portfolio.construction.random.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.portfolio.construction.random.post>[0]
            options?: Parameters<typeof client.portfolio.construction.random.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.construction.random.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioOptimizationEqualRiskContributionsKey() {
  return ['portfolio', '/portfolio/optimization/equal-risk-contributions', 'POST'] as const
}

export function usePostPortfolioOptimizationEqualRiskContributions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['equal-risk-contributions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.portfolio.optimization)['equal-risk-contributions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['equal-risk-contributions']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['equal-risk-contributions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioOptimizationEqualRiskContributionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.portfolio.optimization)['equal-risk-contributions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.portfolio.optimization)['equal-risk-contributions']['post']
        >[0]
        options?: Parameters<
          (typeof client.portfolio.optimization)['equal-risk-contributions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.optimization)['equal-risk-contributions']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['equal-risk-contributions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.optimization[
          'equal-risk-contributions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioOptimizationEqualSharpeRatioContributionsKey() {
  return ['portfolio', '/portfolio/optimization/equal-sharpe-ratio-contributions', 'POST'] as const
}

export function usePostPortfolioOptimizationEqualSharpeRatioContributions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['equal-sharpe-ratio-contributions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.portfolio.optimization)['equal-sharpe-ratio-contributions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['equal-sharpe-ratio-contributions']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['equal-sharpe-ratio-contributions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioOptimizationEqualSharpeRatioContributionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.portfolio.optimization)['equal-sharpe-ratio-contributions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.portfolio.optimization)['equal-sharpe-ratio-contributions']['post']
        >[0]
        options?: Parameters<
          (typeof client.portfolio.optimization)['equal-sharpe-ratio-contributions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.optimization)['equal-sharpe-ratio-contributions']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['equal-sharpe-ratio-contributions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.optimization[
          'equal-sharpe-ratio-contributions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioOptimizationEqualVolatilityWeightedKey() {
  return ['portfolio', '/portfolio/optimization/equal-volatility-weighted', 'POST'] as const
}

export function usePostPortfolioOptimizationEqualVolatilityWeighted<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['equal-volatility-weighted']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.portfolio.optimization)['equal-volatility-weighted']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['equal-volatility-weighted']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['equal-volatility-weighted']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioOptimizationEqualVolatilityWeightedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.portfolio.optimization)['equal-volatility-weighted']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.portfolio.optimization)['equal-volatility-weighted']['post']
        >[0]
        options?: Parameters<
          (typeof client.portfolio.optimization)['equal-volatility-weighted']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.optimization)['equal-volatility-weighted']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['equal-volatility-weighted']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.optimization[
          'equal-volatility-weighted'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioOptimizationEqualWeightedKey() {
  return ['portfolio', '/portfolio/optimization/equal-weighted', 'POST'] as const
}

export function usePostPortfolioOptimizationEqualWeighted<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.portfolio.optimization)['equal-weighted']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.optimization)['equal-weighted']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.portfolio.optimization)['equal-weighted']['post']>[0]
      options?: Parameters<(typeof client.portfolio.optimization)['equal-weighted']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioOptimizationEqualWeightedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.portfolio.optimization)['equal-weighted']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.portfolio.optimization)['equal-weighted']['post']>[0]
        options?: Parameters<(typeof client.portfolio.optimization)['equal-weighted']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.portfolio.optimization)['equal-weighted']['post']>[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['equal-weighted']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.optimization['equal-weighted'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioOptimizationHierarchicalRiskParityKey() {
  return ['portfolio', '/portfolio/optimization/hierarchical-risk-parity', 'POST'] as const
}

export function usePostPortfolioOptimizationHierarchicalRiskParity<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['hierarchical-risk-parity']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.portfolio.optimization)['hierarchical-risk-parity']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['hierarchical-risk-parity']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['hierarchical-risk-parity']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioOptimizationHierarchicalRiskParityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.portfolio.optimization)['hierarchical-risk-parity']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.portfolio.optimization)['hierarchical-risk-parity']['post']
        >[0]
        options?: Parameters<
          (typeof client.portfolio.optimization)['hierarchical-risk-parity']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.optimization)['hierarchical-risk-parity']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['hierarchical-risk-parity']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.optimization[
          'hierarchical-risk-parity'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioOptimizationHierarchicalRiskParityClusteringBasedKey() {
  return [
    'portfolio',
    '/portfolio/optimization/hierarchical-risk-parity/clustering-based',
    'POST',
  ] as const
}

export function usePostPortfolioOptimizationHierarchicalRiskParityClusteringBased<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.portfolio.optimization)['hierarchical-risk-parity']['clustering-based']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.portfolio.optimization)['hierarchical-risk-parity']['clustering-based']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['hierarchical-risk-parity']['clustering-based']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['hierarchical-risk-parity']['clustering-based']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioOptimizationHierarchicalRiskParityClusteringBasedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.portfolio.optimization)['hierarchical-risk-parity']['clustering-based']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.portfolio.optimization)['hierarchical-risk-parity']['clustering-based']['post']
        >[0]
        options?: Parameters<
          (typeof client.portfolio.optimization)['hierarchical-risk-parity']['clustering-based']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.optimization)['hierarchical-risk-parity']['clustering-based']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['hierarchical-risk-parity']['clustering-based']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.optimization['hierarchical-risk-parity'][
          'clustering-based'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioOptimizationInverseVarianceWeightedKey() {
  return ['portfolio', '/portfolio/optimization/inverse-variance-weighted', 'POST'] as const
}

export function usePostPortfolioOptimizationInverseVarianceWeighted<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['inverse-variance-weighted']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.portfolio.optimization)['inverse-variance-weighted']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['inverse-variance-weighted']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['inverse-variance-weighted']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioOptimizationInverseVarianceWeightedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.portfolio.optimization)['inverse-variance-weighted']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.portfolio.optimization)['inverse-variance-weighted']['post']
        >[0]
        options?: Parameters<
          (typeof client.portfolio.optimization)['inverse-variance-weighted']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.optimization)['inverse-variance-weighted']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['inverse-variance-weighted']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.optimization[
          'inverse-variance-weighted'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioOptimizationInverseVolatilityWeightedKey() {
  return ['portfolio', '/portfolio/optimization/inverse-volatility-weighted', 'POST'] as const
}

export function usePostPortfolioOptimizationInverseVolatilityWeighted<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['inverse-volatility-weighted']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.portfolio.optimization)['inverse-volatility-weighted']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['inverse-volatility-weighted']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['inverse-volatility-weighted']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioOptimizationInverseVolatilityWeightedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.portfolio.optimization)['inverse-volatility-weighted']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.portfolio.optimization)['inverse-volatility-weighted']['post']
        >[0]
        options?: Parameters<
          (typeof client.portfolio.optimization)['inverse-volatility-weighted']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.optimization)['inverse-volatility-weighted']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['inverse-volatility-weighted']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.optimization[
          'inverse-volatility-weighted'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioOptimizationMarketCapitalizationWeightedKey() {
  return ['portfolio', '/portfolio/optimization/market-capitalization-weighted', 'POST'] as const
}

export function usePostPortfolioOptimizationMarketCapitalizationWeighted<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['market-capitalization-weighted']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.portfolio.optimization)['market-capitalization-weighted']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['market-capitalization-weighted']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['market-capitalization-weighted']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioOptimizationMarketCapitalizationWeightedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.portfolio.optimization)['market-capitalization-weighted']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.portfolio.optimization)['market-capitalization-weighted']['post']
        >[0]
        options?: Parameters<
          (typeof client.portfolio.optimization)['market-capitalization-weighted']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.optimization)['market-capitalization-weighted']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['market-capitalization-weighted']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.optimization[
          'market-capitalization-weighted'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioOptimizationMaximumDecorrelationKey() {
  return ['portfolio', '/portfolio/optimization/maximum-decorrelation', 'POST'] as const
}

export function usePostPortfolioOptimizationMaximumDecorrelation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['maximum-decorrelation']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.optimization)['maximum-decorrelation']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.portfolio.optimization)['maximum-decorrelation']['post']>[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['maximum-decorrelation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioOptimizationMaximumDecorrelationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.portfolio.optimization)['maximum-decorrelation']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.portfolio.optimization)['maximum-decorrelation']['post']>[0]
        options?: Parameters<
          (typeof client.portfolio.optimization)['maximum-decorrelation']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.optimization)['maximum-decorrelation']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['maximum-decorrelation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.optimization['maximum-decorrelation'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioOptimizationMaximumReturnKey() {
  return ['portfolio', '/portfolio/optimization/maximum-return', 'POST'] as const
}

export function usePostPortfolioOptimizationMaximumReturn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.portfolio.optimization)['maximum-return']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.optimization)['maximum-return']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.portfolio.optimization)['maximum-return']['post']>[0]
      options?: Parameters<(typeof client.portfolio.optimization)['maximum-return']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioOptimizationMaximumReturnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.portfolio.optimization)['maximum-return']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.portfolio.optimization)['maximum-return']['post']>[0]
        options?: Parameters<(typeof client.portfolio.optimization)['maximum-return']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.portfolio.optimization)['maximum-return']['post']>[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['maximum-return']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.optimization['maximum-return'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioOptimizationMaximumReturnDiversifiedKey() {
  return ['portfolio', '/portfolio/optimization/maximum-return/diversified', 'POST'] as const
}

export function usePostPortfolioOptimizationMaximumReturnDiversified<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['maximum-return']['diversified']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.portfolio.optimization)['maximum-return']['diversified']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['maximum-return']['diversified']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['maximum-return']['diversified']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioOptimizationMaximumReturnDiversifiedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.portfolio.optimization)['maximum-return']['diversified']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.portfolio.optimization)['maximum-return']['diversified']['post']
        >[0]
        options?: Parameters<
          (typeof client.portfolio.optimization)['maximum-return']['diversified']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.optimization)['maximum-return']['diversified']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['maximum-return']['diversified']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.optimization[
          'maximum-return'
        ].diversified.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioOptimizationMaximumReturnSubsetResamplingBasedKey() {
  return [
    'portfolio',
    '/portfolio/optimization/maximum-return/subset-resampling-based',
    'POST',
  ] as const
}

export function usePostPortfolioOptimizationMaximumReturnSubsetResamplingBased<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.portfolio.optimization)['maximum-return']['subset-resampling-based']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.portfolio.optimization)['maximum-return']['subset-resampling-based']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['maximum-return']['subset-resampling-based']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['maximum-return']['subset-resampling-based']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioOptimizationMaximumReturnSubsetResamplingBasedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.portfolio.optimization)['maximum-return']['subset-resampling-based']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.portfolio.optimization)['maximum-return']['subset-resampling-based']['post']
        >[0]
        options?: Parameters<
          (typeof client.portfolio.optimization)['maximum-return']['subset-resampling-based']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.optimization)['maximum-return']['subset-resampling-based']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['maximum-return']['subset-resampling-based']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.optimization['maximum-return'][
          'subset-resampling-based'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioOptimizationMaximumSharpeRatioKey() {
  return ['portfolio', '/portfolio/optimization/maximum-sharpe-ratio', 'POST'] as const
}

export function usePostPortfolioOptimizationMaximumSharpeRatio<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['maximum-sharpe-ratio']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.optimization)['maximum-sharpe-ratio']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.portfolio.optimization)['maximum-sharpe-ratio']['post']>[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioOptimizationMaximumSharpeRatioKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.portfolio.optimization)['maximum-sharpe-ratio']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.portfolio.optimization)['maximum-sharpe-ratio']['post']>[0]
        options?: Parameters<
          (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.optimization['maximum-sharpe-ratio'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioOptimizationMaximumSharpeRatioDiversifiedKey() {
  return ['portfolio', '/portfolio/optimization/maximum-sharpe-ratio/diversified', 'POST'] as const
}

export function usePostPortfolioOptimizationMaximumSharpeRatioDiversified<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['diversified']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['diversified']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['diversified']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['diversified']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioOptimizationMaximumSharpeRatioDiversifiedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['diversified']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['diversified']['post']
        >[0]
        options?: Parameters<
          (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['diversified']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['diversified']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['diversified']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.optimization[
          'maximum-sharpe-ratio'
        ].diversified.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioOptimizationMaximumSharpeRatioSubsetResamplingBasedKey() {
  return [
    'portfolio',
    '/portfolio/optimization/maximum-sharpe-ratio/subset-resampling-based',
    'POST',
  ] as const
}

export function usePostPortfolioOptimizationMaximumSharpeRatioSubsetResamplingBased<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['subset-resampling-based']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['subset-resampling-based']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['subset-resampling-based']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['subset-resampling-based']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostPortfolioOptimizationMaximumSharpeRatioSubsetResamplingBasedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['subset-resampling-based']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['subset-resampling-based']['post']
        >[0]
        options?: Parameters<
          (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['subset-resampling-based']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['subset-resampling-based']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['maximum-sharpe-ratio']['subset-resampling-based']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.optimization['maximum-sharpe-ratio'][
          'subset-resampling-based'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioOptimizationMaximumUlcerPerformanceIndexKey() {
  return ['portfolio', '/portfolio/optimization/maximum-ulcer-performance-index', 'POST'] as const
}

export function usePostPortfolioOptimizationMaximumUlcerPerformanceIndex<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['maximum-ulcer-performance-index']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.portfolio.optimization)['maximum-ulcer-performance-index']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['maximum-ulcer-performance-index']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['maximum-ulcer-performance-index']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioOptimizationMaximumUlcerPerformanceIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.portfolio.optimization)['maximum-ulcer-performance-index']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.portfolio.optimization)['maximum-ulcer-performance-index']['post']
        >[0]
        options?: Parameters<
          (typeof client.portfolio.optimization)['maximum-ulcer-performance-index']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.optimization)['maximum-ulcer-performance-index']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['maximum-ulcer-performance-index']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.optimization[
          'maximum-ulcer-performance-index'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioOptimizationMeanVarianceEfficientKey() {
  return ['portfolio', '/portfolio/optimization/mean-variance-efficient', 'POST'] as const
}

export function usePostPortfolioOptimizationMeanVarianceEfficient<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['mean-variance-efficient']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.portfolio.optimization)['mean-variance-efficient']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.portfolio.optimization)['mean-variance-efficient']['post']>[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['mean-variance-efficient']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioOptimizationMeanVarianceEfficientKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.portfolio.optimization)['mean-variance-efficient']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.portfolio.optimization)['mean-variance-efficient']['post']
        >[0]
        options?: Parameters<
          (typeof client.portfolio.optimization)['mean-variance-efficient']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.optimization)['mean-variance-efficient']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['mean-variance-efficient']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.optimization['mean-variance-efficient'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioOptimizationMeanVarianceEfficientDiversifiedKey() {
  return [
    'portfolio',
    '/portfolio/optimization/mean-variance-efficient/diversified',
    'POST',
  ] as const
}

export function usePostPortfolioOptimizationMeanVarianceEfficientDiversified<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.portfolio.optimization)['mean-variance-efficient']['diversified']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.portfolio.optimization)['mean-variance-efficient']['diversified']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['mean-variance-efficient']['diversified']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['mean-variance-efficient']['diversified']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioOptimizationMeanVarianceEfficientDiversifiedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.portfolio.optimization)['mean-variance-efficient']['diversified']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.portfolio.optimization)['mean-variance-efficient']['diversified']['post']
        >[0]
        options?: Parameters<
          (typeof client.portfolio.optimization)['mean-variance-efficient']['diversified']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.optimization)['mean-variance-efficient']['diversified']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['mean-variance-efficient']['diversified']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.optimization[
          'mean-variance-efficient'
        ].diversified.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioOptimizationMeanVarianceEfficientSubsetResamplingBasedKey() {
  return [
    'portfolio',
    '/portfolio/optimization/mean-variance-efficient/subset-resampling-based',
    'POST',
  ] as const
}

export function usePostPortfolioOptimizationMeanVarianceEfficientSubsetResamplingBased<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.portfolio.optimization)['mean-variance-efficient']['subset-resampling-based']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.portfolio.optimization)['mean-variance-efficient']['subset-resampling-based']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['mean-variance-efficient']['subset-resampling-based']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['mean-variance-efficient']['subset-resampling-based']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostPortfolioOptimizationMeanVarianceEfficientSubsetResamplingBasedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.portfolio.optimization)['mean-variance-efficient']['subset-resampling-based']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.portfolio.optimization)['mean-variance-efficient']['subset-resampling-based']['post']
        >[0]
        options?: Parameters<
          (typeof client.portfolio.optimization)['mean-variance-efficient']['subset-resampling-based']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.optimization)['mean-variance-efficient']['subset-resampling-based']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['mean-variance-efficient']['subset-resampling-based']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.optimization['mean-variance-efficient'][
          'subset-resampling-based'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioOptimizationMinimumCorrelationKey() {
  return ['portfolio', '/portfolio/optimization/minimum-correlation', 'POST'] as const
}

export function usePostPortfolioOptimizationMinimumCorrelation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['minimum-correlation']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.optimization)['minimum-correlation']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.portfolio.optimization)['minimum-correlation']['post']>[0]
      options?: Parameters<(typeof client.portfolio.optimization)['minimum-correlation']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioOptimizationMinimumCorrelationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.portfolio.optimization)['minimum-correlation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.portfolio.optimization)['minimum-correlation']['post']>[0]
        options?: Parameters<
          (typeof client.portfolio.optimization)['minimum-correlation']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.optimization)['minimum-correlation']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['minimum-correlation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.optimization['minimum-correlation'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioOptimizationMinimumUlcerIndexKey() {
  return ['portfolio', '/portfolio/optimization/minimum-ulcer-index', 'POST'] as const
}

export function usePostPortfolioOptimizationMinimumUlcerIndex<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['minimum-ulcer-index']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.optimization)['minimum-ulcer-index']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.portfolio.optimization)['minimum-ulcer-index']['post']>[0]
      options?: Parameters<(typeof client.portfolio.optimization)['minimum-ulcer-index']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioOptimizationMinimumUlcerIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.portfolio.optimization)['minimum-ulcer-index']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.portfolio.optimization)['minimum-ulcer-index']['post']>[0]
        options?: Parameters<
          (typeof client.portfolio.optimization)['minimum-ulcer-index']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.optimization)['minimum-ulcer-index']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['minimum-ulcer-index']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.optimization['minimum-ulcer-index'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioOptimizationMinimumVarianceKey() {
  return ['portfolio', '/portfolio/optimization/minimum-variance', 'POST'] as const
}

export function usePostPortfolioOptimizationMinimumVariance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['minimum-variance']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.optimization)['minimum-variance']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.portfolio.optimization)['minimum-variance']['post']>[0]
      options?: Parameters<(typeof client.portfolio.optimization)['minimum-variance']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioOptimizationMinimumVarianceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.portfolio.optimization)['minimum-variance']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.portfolio.optimization)['minimum-variance']['post']>[0]
        options?: Parameters<(typeof client.portfolio.optimization)['minimum-variance']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.portfolio.optimization)['minimum-variance']['post']>[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['minimum-variance']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.optimization['minimum-variance'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioOptimizationMinimumVarianceDiversifiedKey() {
  return ['portfolio', '/portfolio/optimization/minimum-variance/diversified', 'POST'] as const
}

export function usePostPortfolioOptimizationMinimumVarianceDiversified<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['minimum-variance']['diversified']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.portfolio.optimization)['minimum-variance']['diversified']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['minimum-variance']['diversified']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['minimum-variance']['diversified']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioOptimizationMinimumVarianceDiversifiedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.portfolio.optimization)['minimum-variance']['diversified']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.portfolio.optimization)['minimum-variance']['diversified']['post']
        >[0]
        options?: Parameters<
          (typeof client.portfolio.optimization)['minimum-variance']['diversified']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.optimization)['minimum-variance']['diversified']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['minimum-variance']['diversified']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.optimization[
          'minimum-variance'
        ].diversified.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioOptimizationMinimumVarianceSubsetResamplingBasedKey() {
  return [
    'portfolio',
    '/portfolio/optimization/minimum-variance/subset-resampling-based',
    'POST',
  ] as const
}

export function usePostPortfolioOptimizationMinimumVarianceSubsetResamplingBased<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.portfolio.optimization)['minimum-variance']['subset-resampling-based']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.portfolio.optimization)['minimum-variance']['subset-resampling-based']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.portfolio.optimization)['minimum-variance']['subset-resampling-based']['post']
      >[0]
      options?: Parameters<
        (typeof client.portfolio.optimization)['minimum-variance']['subset-resampling-based']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioOptimizationMinimumVarianceSubsetResamplingBasedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.portfolio.optimization)['minimum-variance']['subset-resampling-based']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.portfolio.optimization)['minimum-variance']['subset-resampling-based']['post']
        >[0]
        options?: Parameters<
          (typeof client.portfolio.optimization)['minimum-variance']['subset-resampling-based']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.optimization)['minimum-variance']['subset-resampling-based']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['minimum-variance']['subset-resampling-based']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.optimization['minimum-variance'][
          'subset-resampling-based'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioOptimizationMostDiversifiedKey() {
  return ['portfolio', '/portfolio/optimization/most-diversified', 'POST'] as const
}

export function usePostPortfolioOptimizationMostDiversified<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.optimization)['most-diversified']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.optimization)['most-diversified']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.portfolio.optimization)['most-diversified']['post']>[0]
      options?: Parameters<(typeof client.portfolio.optimization)['most-diversified']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioOptimizationMostDiversifiedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.portfolio.optimization)['most-diversified']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.portfolio.optimization)['most-diversified']['post']>[0]
        options?: Parameters<(typeof client.portfolio.optimization)['most-diversified']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.portfolio.optimization)['most-diversified']['post']>[0]
            options?: Parameters<
              (typeof client.portfolio.optimization)['most-diversified']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.optimization['most-diversified'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioSimulationRebalancingDriftWeightKey() {
  return ['portfolio', '/portfolio/simulation/rebalancing/drift-weight', 'POST'] as const
}

export function usePostPortfolioSimulationRebalancingDriftWeight<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.simulation.rebalancing)['drift-weight']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.simulation.rebalancing)['drift-weight']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.portfolio.simulation.rebalancing)['drift-weight']['post']>[0]
      options?: Parameters<
        (typeof client.portfolio.simulation.rebalancing)['drift-weight']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioSimulationRebalancingDriftWeightKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.portfolio.simulation.rebalancing)['drift-weight']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.portfolio.simulation.rebalancing)['drift-weight']['post']
        >[0]
        options?: Parameters<
          (typeof client.portfolio.simulation.rebalancing)['drift-weight']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.simulation.rebalancing)['drift-weight']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.simulation.rebalancing)['drift-weight']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.simulation.rebalancing['drift-weight'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioSimulationRebalancingFixedWeightKey() {
  return ['portfolio', '/portfolio/simulation/rebalancing/fixed-weight', 'POST'] as const
}

export function usePostPortfolioSimulationRebalancingFixedWeight<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.simulation.rebalancing)['fixed-weight']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio.simulation.rebalancing)['fixed-weight']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.portfolio.simulation.rebalancing)['fixed-weight']['post']>[0]
      options?: Parameters<
        (typeof client.portfolio.simulation.rebalancing)['fixed-weight']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioSimulationRebalancingFixedWeightKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.portfolio.simulation.rebalancing)['fixed-weight']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.portfolio.simulation.rebalancing)['fixed-weight']['post']
        >[0]
        options?: Parameters<
          (typeof client.portfolio.simulation.rebalancing)['fixed-weight']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.simulation.rebalancing)['fixed-weight']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.simulation.rebalancing)['fixed-weight']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.simulation.rebalancing['fixed-weight'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioSimulationRebalancingRandomWeightKey() {
  return ['portfolio', '/portfolio/simulation/rebalancing/random-weight', 'POST'] as const
}

export function usePostPortfolioSimulationRebalancingRandomWeight<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.portfolio.simulation.rebalancing)['random-weight']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.portfolio.simulation.rebalancing)['random-weight']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.portfolio.simulation.rebalancing)['random-weight']['post']>[0]
      options?: Parameters<
        (typeof client.portfolio.simulation.rebalancing)['random-weight']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioSimulationRebalancingRandomWeightKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.portfolio.simulation.rebalancing)['random-weight']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.portfolio.simulation.rebalancing)['random-weight']['post']
        >[0]
        options?: Parameters<
          (typeof client.portfolio.simulation.rebalancing)['random-weight']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.portfolio.simulation.rebalancing)['random-weight']['post']
            >[0]
            options?: Parameters<
              (typeof client.portfolio.simulation.rebalancing)['random-weight']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.simulation.rebalancing['random-weight'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
