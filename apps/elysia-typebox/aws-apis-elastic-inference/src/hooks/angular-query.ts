import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getDescribeAcceleratorOfferingsKey() {
  return ['describe-accelerator-offerings'] as const
}

export function getDescribeAcceleratorTypesKey() {
  return ['describe-accelerator-types'] as const
}

export function getDescribeAcceleratorsKey() {
  return ['describe-accelerators'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getPostDescribeAcceleratorOfferingsMutationKey() {
  return ['describe-accelerator-offerings', '/describe-accelerator-offerings', 'POST'] as const
}

export function getPostDescribeAcceleratorOfferingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['describe-accelerator-offerings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['describe-accelerator-offerings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['describe-accelerator-offerings']['post']>[0]
      options?: Parameters<(typeof client)['describe-accelerator-offerings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeAcceleratorOfferingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['describe-accelerator-offerings'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDescribeAcceleratorOfferings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['describe-accelerator-offerings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['describe-accelerator-offerings']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['describe-accelerator-offerings']['post']>[0]
          options?: Parameters<(typeof client)['describe-accelerator-offerings']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDescribeAcceleratorOfferingsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDescribeAcceleratorTypesQueryKey() {
  return ['describe-accelerator-types', '/describe-accelerator-types'] as const
}

export function getDescribeAcceleratorTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['describe-accelerator-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['describe-accelerator-types']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['describe-accelerator-types']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['describe-accelerator-types']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDescribeAcceleratorTypesQueryKey>
  >({
    queryKey: getDescribeAcceleratorTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['describe-accelerator-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectDescribeAcceleratorTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['describe-accelerator-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['describe-accelerator-types']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['describe-accelerator-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDescribeAcceleratorTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['describe-accelerator-types']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDescribeAcceleratorTypesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostDescribeAcceleratorsMutationKey() {
  return ['describe-accelerators', '/describe-accelerators', 'POST'] as const
}

export function getPostDescribeAcceleratorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['describe-accelerators']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['describe-accelerators']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['describe-accelerators']['post']>[0]
      options?: Parameters<(typeof client)['describe-accelerators']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeAcceleratorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['describe-accelerators'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDescribeAccelerators<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['describe-accelerators']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['describe-accelerators']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['describe-accelerators']['post']>[0]
          options?: Parameters<(typeof client)['describe-accelerators']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDescribeAcceleratorsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTagsResourceArnQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tags>['post']>[0]
          options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
