import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiAuthorsIdQueryKey(
  params: Parameters<typeof client.api.authors>[0],
  options?: Parameters<ReturnType<typeof client.api.authors>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/authors/{id}', params, keyArgs] as const
}

export function getApiAuthorsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.authors>[0],
  options?: Parameters<ReturnType<typeof client.api.authors>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.authors>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAuthorsIdQueryKey>
  >({
    queryKey: getApiAuthorsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .authors(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiAuthorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.authors>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.authors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAuthorsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.authors>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAuthorsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getDeleteApiAuthorsIdMutationKey() {
  return ['api', '/api/authors/{id}', 'DELETE'] as const
}

export function getDeleteApiAuthorsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.authors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.authors>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.authors>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.authors>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAuthorsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.authors(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiAuthorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.authors>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.authors>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.authors>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.authors>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiAuthorsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchApiAuthorsIdMutationKey() {
  return ['api', '/api/authors/{id}', 'PATCH'] as const
}

export function getPatchApiAuthorsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.authors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.authors>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.authors>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.authors>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiAuthorsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.authors(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiAuthorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.authors>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.authors>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.authors>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.authors>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiAuthorsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiAuthorsIdImageQueryKey(params: Parameters<typeof client.api.authors>[0]) {
  return ['api', '/api/authors/{id}/image', params] as const
}

export function getApiAuthorsIdImageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.authors>[0],
  options?: Parameters<ReturnType<typeof client.api.authors>['image']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAuthorsIdImageQueryKey>
  >({
    queryKey: getApiAuthorsIdImageQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .authors(params)
        .image.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiAuthorsIdImage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.authors>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAuthorsIdImageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.authors>['image']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAuthorsIdImageQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostApiAuthorsIdImageMutationKey() {
  return ['api', '/api/authors/{id}/image', 'POST'] as const
}

export function getPostApiAuthorsIdImageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.authors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.authors>['image']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.authors>['image']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAuthorsIdImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.authors(params).image.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiAuthorsIdImage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.authors>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.authors>['image']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.authors>['image']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiAuthorsIdImageMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiAuthorsIdImageMutationKey() {
  return ['api', '/api/authors/{id}/image', 'DELETE'] as const
}

export function getDeleteApiAuthorsIdImageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.authors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.authors>['image']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.authors>['image']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAuthorsIdImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.authors(params).image.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiAuthorsIdImage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.authors>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.authors>['image']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.authors>['image']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiAuthorsIdImageMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchApiAuthorsIdImageMutationKey() {
  return ['api', '/api/authors/{id}/image', 'PATCH'] as const
}

export function getPatchApiAuthorsIdImageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.authors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.authors>['image']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.authors>['image']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiAuthorsIdImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.authors(params).image.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiAuthorsIdImage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.authors>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.authors>['image']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.authors>['image']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiAuthorsIdImageMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiAuthorsIdMatchMutationKey() {
  return ['api', '/api/authors/{id}/match', 'POST'] as const
}

export function getPostApiAuthorsIdMatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['match']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.authors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.authors>['match']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.authors>['match']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.authors>['match']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAuthorsIdMatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.authors(params).match.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiAuthorsIdMatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['match']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.authors>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.authors>['match']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.authors>['match']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.authors>['match']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiAuthorsIdMatchMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiEmailsSettingsQueryKey() {
  return ['api', '/api/emails/settings'] as const
}

export function getApiEmailsSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.emails.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.emails.settings.get>>['error'], null>,
>(options?: Parameters<typeof client.api.emails.settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.emails.settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiEmailsSettingsQueryKey>
  >({
    queryKey: getApiEmailsSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.emails.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiEmailsSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.emails.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.emails.settings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.emails.settings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiEmailsSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.emails.settings.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiEmailsSettingsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPatchApiEmailsSettingsMutationKey() {
  return ['api', '/api/emails/settings', 'PATCH'] as const
}

export function getPatchApiEmailsSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.emails.settings.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.emails.settings.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.emails.settings.patch>[0]
      options?: Parameters<typeof client.api.emails.settings.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiEmailsSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.emails.settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiEmailsSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.api.emails.settings.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.emails.settings.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.emails.settings.patch>[0]
          options?: Parameters<typeof client.api.emails.settings.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiEmailsSettingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiEmailsTestMutationKey() {
  return ['api', '/api/emails/test', 'POST'] as const
}

export function getPostApiEmailsTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.emails.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.emails.test.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.emails.test.post>[0]
      options?: Parameters<typeof client.api.emails.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEmailsTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.emails.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiEmailsTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.emails.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.emails.test.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.emails.test.post>[0]
          options?: Parameters<typeof client.api.emails.test.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiEmailsTestMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiEmailsEreaderDevicesMutationKey() {
  return ['api', '/api/emails/ereader-devices', 'POST'] as const
}

export function getPostApiEmailsEreaderDevicesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.emails)['ereader-devices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.emails)['ereader-devices']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.emails)['ereader-devices']['post']>[0]
      options?: Parameters<(typeof client.api.emails)['ereader-devices']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEmailsEreaderDevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.emails['ereader-devices'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiEmailsEreaderDevices<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.emails)['ereader-devices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.emails)['ereader-devices']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.emails)['ereader-devices']['post']>[0]
          options?: Parameters<(typeof client.api.emails)['ereader-devices']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiEmailsEreaderDevicesMutationOptions<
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

export function getPostApiEmailsSendEbookToDeviceMutationKey() {
  return ['api', '/api/emails/send-ebook-to-device', 'POST'] as const
}

export function getPostApiEmailsSendEbookToDeviceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.emails)['send-ebook-to-device']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.emails)['send-ebook-to-device']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.emails)['send-ebook-to-device']['post']>[0]
      options?: Parameters<(typeof client.api.emails)['send-ebook-to-device']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEmailsSendEbookToDeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.emails['send-ebook-to-device'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiEmailsSendEbookToDevice<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.emails)['send-ebook-to-device']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.emails)['send-ebook-to-device']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.emails)['send-ebook-to-device']['post']>[0]
          options?: Parameters<(typeof client.api.emails)['send-ebook-to-device']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiEmailsSendEbookToDeviceMutationOptions<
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

export function getApiLibrariesQueryKey() {
  return ['api', '/api/libraries'] as const
}

export function getApiLibrariesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.libraries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.libraries.get>>['error'], null>,
>(options?: Parameters<typeof client.api.libraries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.libraries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiLibrariesQueryKey>
  >({
    queryKey: getApiLibrariesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.libraries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLibraries<
  TData = Extract<Awaited<ReturnType<typeof client.api.libraries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.libraries.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.libraries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiLibrariesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.libraries.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiLibrariesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiLibrariesMutationKey() {
  return ['api', '/api/libraries', 'POST'] as const
}

export function getPostApiLibrariesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.libraries.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.libraries.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.libraries.post>[0]
      options?: Parameters<typeof client.api.libraries.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLibrariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.libraries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiLibraries<
  TError = Exclude<Awaited<ReturnType<typeof client.api.libraries.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.libraries.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.libraries.post>[0]
          options?: Parameters<typeof client.api.libraries.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiLibrariesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiLibrariesIdQueryKey(
  params: Parameters<typeof client.api.libraries>[0],
  options?: Parameters<ReturnType<typeof client.api.libraries>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/libraries/{id}', params, keyArgs] as const
}

export function getApiLibrariesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.libraries>[0],
  options?: Parameters<ReturnType<typeof client.api.libraries>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.libraries>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLibrariesIdQueryKey>
  >({
    queryKey: getApiLibrariesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .libraries(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLibrariesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.libraries>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.libraries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLibrariesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.libraries>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiLibrariesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getDeleteApiLibrariesIdMutationKey() {
  return ['api', '/api/libraries/{id}', 'DELETE'] as const
}

export function getDeleteApiLibrariesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.libraries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.libraries>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.libraries>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.libraries>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLibrariesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.libraries(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiLibrariesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.libraries>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.libraries>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.libraries>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.libraries>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiLibrariesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchApiLibrariesIdMutationKey() {
  return ['api', '/api/libraries/{id}', 'PATCH'] as const
}

export function getPatchApiLibrariesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.libraries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.libraries>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.libraries>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.libraries>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiLibrariesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.libraries(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiLibrariesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.libraries>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.libraries>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.libraries>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.libraries>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiLibrariesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiLibrariesIdAuthorsQueryKey(
  params: Parameters<typeof client.api.libraries>[0],
) {
  return ['api', '/api/libraries/{id}/authors', params] as const
}

export function getApiLibrariesIdAuthorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['authors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['authors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.libraries>[0],
  options?: Parameters<ReturnType<typeof client.api.libraries>['authors']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.libraries>['authors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLibrariesIdAuthorsQueryKey>
  >({
    queryKey: getApiLibrariesIdAuthorsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .libraries(params)
        .authors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLibrariesIdAuthors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['authors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['authors']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.libraries>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.libraries>['authors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLibrariesIdAuthorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.libraries>['authors']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiLibrariesIdAuthorsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiLibrariesIdItemsQueryKey(
  params: Parameters<typeof client.api.libraries>[0],
  options?: Parameters<ReturnType<typeof client.api.libraries>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/libraries/{id}/items', params, keyArgs] as const
}

export function getApiLibrariesIdItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.libraries>[0],
  options?: Parameters<ReturnType<typeof client.api.libraries>['items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.libraries>['items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLibrariesIdItemsQueryKey>
  >({
    queryKey: getApiLibrariesIdItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .libraries(params)
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLibrariesIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['items']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.libraries>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.libraries>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLibrariesIdItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.libraries>['items']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiLibrariesIdItemsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteApiLibrariesIdIssuesMutationKey() {
  return ['api', '/api/libraries/{id}/issues', 'DELETE'] as const
}

export function getDeleteApiLibrariesIdIssuesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['issues']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.libraries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.libraries>['issues']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.libraries>['issues']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.libraries>['issues']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLibrariesIdIssuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.libraries(params).issues.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiLibrariesIdIssues<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['issues']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.libraries>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.libraries>['issues']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.libraries>['issues']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.libraries>['issues']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiLibrariesIdIssuesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiLibrariesIdSeriesQueryKey(
  params: Parameters<typeof client.api.libraries>[0],
  options?: Parameters<ReturnType<typeof client.api.libraries>['series']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/libraries/{id}/series', params, keyArgs] as const
}

export function getApiLibrariesIdSeriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['series']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['series']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.libraries>[0],
  options?: Parameters<ReturnType<typeof client.api.libraries>['series']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.libraries>['series']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLibrariesIdSeriesQueryKey>
  >({
    queryKey: getApiLibrariesIdSeriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .libraries(params)
        .series.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLibrariesIdSeries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['series']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['series']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.libraries>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.libraries>['series']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLibrariesIdSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.libraries>['series']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiLibrariesIdSeriesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiLibrariesIdSeriesSeriesIdQueryKey(
  params: Parameters<typeof client.api.libraries>[0],
  params2: Parameters<ReturnType<typeof client.api.libraries>['series']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.libraries>['series']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/libraries/{id}/series/{seriesId}', params, params2, keyArgs] as const
}

export function getApiLibrariesIdSeriesSeriesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.libraries>['series']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.libraries>['series']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.libraries>[0],
  params2: Parameters<ReturnType<typeof client.api.libraries>['series']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.libraries>['series']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.libraries>['series']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLibrariesIdSeriesSeriesIdQueryKey>
  >({
    queryKey: getApiLibrariesIdSeriesSeriesIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .libraries(params)
        .series(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLibrariesIdSeriesSeriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.libraries>['series']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.libraries>['series']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.libraries>[0],
  params2: () => Parameters<ReturnType<typeof client.api.libraries>['series']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.libraries>['series']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLibrariesIdSeriesSeriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.libraries>['series']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiLibrariesIdSeriesSeriesIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getApiNotificationsQueryKey() {
  return ['api', '/api/notifications'] as const
}

export function getApiNotificationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.notifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.notifications.get>>['error'], null>,
>(options?: Parameters<typeof client.api.notifications.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.notifications.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiNotificationsQueryKey>
  >({
    queryKey: getApiNotificationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.notifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiNotifications<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.notifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.notifications.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.notifications.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.notifications.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiNotificationsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostApiNotificationsMutationKey() {
  return ['api', '/api/notifications', 'POST'] as const
}

export function getPostApiNotificationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.notifications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.notifications.post>[0]
      options?: Parameters<typeof client.api.notifications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiNotificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.notifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.api.notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.notifications.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.notifications.post>[0]
          options?: Parameters<typeof client.api.notifications.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiNotificationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchApiNotificationsMutationKey() {
  return ['api', '/api/notifications', 'PATCH'] as const
}

export function getPatchApiNotificationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.notifications.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.notifications.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.notifications.patch>[0]
      options?: Parameters<typeof client.api.notifications.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiNotificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.notifications.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.api.notifications.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.notifications.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.notifications.patch>[0]
          options?: Parameters<typeof client.api.notifications.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiNotificationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiNotificationdataQueryKey() {
  return ['api', '/api/notificationdata'] as const
}

export function getApiNotificationdataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.notificationdata.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.notificationdata.get>>['error'], null>,
>(options?: Parameters<typeof client.api.notificationdata.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.notificationdata.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiNotificationdataQueryKey>
  >({
    queryKey: getApiNotificationdataQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.notificationdata.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiNotificationdata<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.notificationdata.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.notificationdata.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.notificationdata.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNotificationdataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.notificationdata.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiNotificationdataQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiNotificationsTestQueryKey(
  options?: Parameters<typeof client.api.notifications.test.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/notifications/test', keyArgs] as const
}

export function getApiNotificationsTestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.notifications.test.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.notifications.test.get>>['error'], null>,
>(options?: Parameters<typeof client.api.notifications.test.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.notifications.test.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiNotificationsTestQueryKey>
  >({
    queryKey: getApiNotificationsTestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.notifications.test.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiNotificationsTest<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.notifications.test.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.notifications.test.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.notifications.test.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNotificationsTestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.notifications.test.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiNotificationsTestQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getDeleteApiNotificationsIdMutationKey() {
  return ['api', '/api/notifications/{id}', 'DELETE'] as const
}

export function getDeleteApiNotificationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.notifications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.notifications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.notifications>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.notifications>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.notifications>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiNotificationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.notifications(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiNotificationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.notifications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.notifications>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.notifications>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.notifications>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.notifications>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiNotificationsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchApiNotificationsIdMutationKey() {
  return ['api', '/api/notifications/{id}', 'PATCH'] as const
}

export function getPatchApiNotificationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.notifications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.notifications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.notifications>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.notifications>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.notifications>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiNotificationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.notifications(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiNotificationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.notifications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.notifications>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.notifications>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.notifications>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.notifications>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiNotificationsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiNotificationsIdTestQueryKey(
  params: Parameters<typeof client.api.notifications>[0],
) {
  return ['api', '/api/notifications/{id}/test', params] as const
}

export function getApiNotificationsIdTestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.notifications>['test']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.notifications>['test']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.notifications>[0],
  options?: Parameters<ReturnType<typeof client.api.notifications>['test']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.notifications>['test']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiNotificationsIdTestQueryKey>
  >({
    queryKey: getApiNotificationsIdTestQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .notifications(params)
        .test.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiNotificationsIdTest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.notifications>['test']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.notifications>['test']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.notifications>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.notifications>['test']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNotificationsIdTestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.notifications>['test']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiNotificationsIdTestQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostApiPodcastsMutationKey() {
  return ['api', '/api/podcasts', 'POST'] as const
}

export function getPostApiPodcastsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.podcasts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.podcasts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.podcasts.post>[0]
      options?: Parameters<typeof client.api.podcasts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPodcastsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.podcasts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiPodcasts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.podcasts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.podcasts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.podcasts.post>[0]
          options?: Parameters<typeof client.api.podcasts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPodcastsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiPodcastsFeedMutationKey() {
  return ['api', '/api/podcasts/feed', 'POST'] as const
}

export function getPostApiPodcastsFeedMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.podcasts.feed.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.podcasts.feed.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.podcasts.feed.post>[0]
      options?: Parameters<typeof client.api.podcasts.feed.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPodcastsFeedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.podcasts.feed.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiPodcastsFeed<
  TError = Exclude<Awaited<ReturnType<typeof client.api.podcasts.feed.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.podcasts.feed.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.podcasts.feed.post>[0]
          options?: Parameters<typeof client.api.podcasts.feed.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPodcastsFeedMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiPodcastsOpmlParseMutationKey() {
  return ['api', '/api/podcasts/opml/parse', 'POST'] as const
}

export function getPostApiPodcastsOpmlParseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.podcasts.opml.parse.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.podcasts.opml.parse.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.podcasts.opml.parse.post>[0]
      options?: Parameters<typeof client.api.podcasts.opml.parse.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPodcastsOpmlParseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.podcasts.opml.parse.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiPodcastsOpmlParse<
  TError = Exclude<Awaited<ReturnType<typeof client.api.podcasts.opml.parse.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.podcasts.opml.parse.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.podcasts.opml.parse.post>[0]
          options?: Parameters<typeof client.api.podcasts.opml.parse.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPodcastsOpmlParseMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiPodcastsOpmlCreateMutationKey() {
  return ['api', '/api/podcasts/opml/create', 'POST'] as const
}

export function getPostApiPodcastsOpmlCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.podcasts.opml.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.podcasts.opml.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.podcasts.opml.create.post>[0]
      options?: Parameters<typeof client.api.podcasts.opml.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPodcastsOpmlCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.podcasts.opml.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiPodcastsOpmlCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.podcasts.opml.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.podcasts.opml.create.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.podcasts.opml.create.post>[0]
          options?: Parameters<typeof client.api.podcasts.opml.create.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPodcastsOpmlCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPodcastsIdChecknewQueryKey(
  params: Parameters<typeof client.api.podcasts>[0],
  options?: Parameters<ReturnType<typeof client.api.podcasts>['checknew']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/podcasts/{id}/checknew', params, keyArgs] as const
}

export function getApiPodcastsIdChecknewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['checknew']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['checknew']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.podcasts>[0],
  options?: Parameters<ReturnType<typeof client.api.podcasts>['checknew']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['checknew']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPodcastsIdChecknewQueryKey>
  >({
    queryKey: getApiPodcastsIdChecknewQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .podcasts(params)
        .checknew.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPodcastsIdChecknew<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['checknew']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['checknew']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.podcasts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['checknew']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPodcastsIdChecknewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.podcasts>['checknew']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPodcastsIdChecknewQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiPodcastsIdClearQueueQueryKey(
  params: Parameters<typeof client.api.podcasts>[0],
) {
  return ['api', '/api/podcasts/{id}/clear-queue', params] as const
}

export function getApiPodcastsIdClearQueueQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['clear-queue']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['clear-queue']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.podcasts>[0],
  options?: Parameters<ReturnType<typeof client.api.podcasts>['clear-queue']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['clear-queue']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPodcastsIdClearQueueQueryKey>
  >({
    queryKey: getApiPodcastsIdClearQueueQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .podcasts(params)
        ['clear-queue'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPodcastsIdClearQueue<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['clear-queue']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['clear-queue']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.podcasts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['clear-queue']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPodcastsIdClearQueueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.podcasts>['clear-queue']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPodcastsIdClearQueueQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiPodcastsIdDownloadsQueryKey(
  params: Parameters<typeof client.api.podcasts>[0],
) {
  return ['api', '/api/podcasts/{id}/downloads', params] as const
}

export function getApiPodcastsIdDownloadsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['downloads']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['downloads']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.podcasts>[0],
  options?: Parameters<ReturnType<typeof client.api.podcasts>['downloads']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['downloads']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPodcastsIdDownloadsQueryKey>
  >({
    queryKey: getApiPodcastsIdDownloadsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .podcasts(params)
        .downloads.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPodcastsIdDownloads<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['downloads']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['downloads']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.podcasts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['downloads']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPodcastsIdDownloadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.podcasts>['downloads']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPodcastsIdDownloadsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiPodcastsIdSearchEpisodeQueryKey(
  params: Parameters<typeof client.api.podcasts>[0],
  options: Parameters<ReturnType<typeof client.api.podcasts>['search-episode']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/podcasts/{id}/search-episode', params, keyArgs] as const
}

export function getApiPodcastsIdSearchEpisodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['search-episode']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['search-episode']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.podcasts>[0],
  options: Parameters<ReturnType<typeof client.api.podcasts>['search-episode']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['search-episode']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPodcastsIdSearchEpisodeQueryKey>
  >({
    queryKey: getApiPodcastsIdSearchEpisodeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .podcasts(params)
        ['search-episode'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPodcastsIdSearchEpisode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['search-episode']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['search-episode']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.podcasts>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['search-episode']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPodcastsIdSearchEpisodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.podcasts>['search-episode']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiPodcastsIdSearchEpisodeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostApiPodcastsIdDownloadEpisodesMutationKey() {
  return ['api', '/api/podcasts/{id}/download-episodes', 'POST'] as const
}

export function getPostApiPodcastsIdDownloadEpisodesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.podcasts>['download-episodes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.podcasts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['download-episodes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.podcasts>['download-episodes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.podcasts>['download-episodes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPodcastsIdDownloadEpisodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .podcasts(params)
        ['download-episodes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiPodcastsIdDownloadEpisodes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.podcasts>['download-episodes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.podcasts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['download-episodes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.podcasts>['download-episodes']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.podcasts>['download-episodes']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPodcastsIdDownloadEpisodesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiPodcastsIdMatchEpisodesMutationKey() {
  return ['api', '/api/podcasts/{id}/match-episodes', 'POST'] as const
}

export function getPostApiPodcastsIdMatchEpisodesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['match-episodes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.podcasts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['match-episodes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.podcasts>['match-episodes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.podcasts>['match-episodes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPodcastsIdMatchEpisodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .podcasts(params)
        ['match-episodes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiPodcastsIdMatchEpisodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['match-episodes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.podcasts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['match-episodes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.podcasts>['match-episodes']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.podcasts>['match-episodes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPodcastsIdMatchEpisodesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPodcastsIdEpisodeEpisodeIdQueryKey(
  params: Parameters<typeof client.api.podcasts>[0],
  params2: Parameters<ReturnType<typeof client.api.podcasts>['episode']>[0],
) {
  return ['api', '/api/podcasts/{id}/episode/{episodeId}', params, params2] as const
}

export function getApiPodcastsIdEpisodeEpisodeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.podcasts>[0],
  params2: Parameters<ReturnType<typeof client.api.podcasts>['episode']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPodcastsIdEpisodeEpisodeIdQueryKey>
  >({
    queryKey: getApiPodcastsIdEpisodeEpisodeIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .podcasts(params)
        .episode(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPodcastsIdEpisodeEpisodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.podcasts>[0],
  params2: () => Parameters<ReturnType<typeof client.api.podcasts>['episode']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPodcastsIdEpisodeEpisodeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPodcastsIdEpisodeEpisodeIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDeleteApiPodcastsIdEpisodeEpisodeIdMutationKey() {
  return ['api', '/api/podcasts/{id}/episode/{episodeId}', 'DELETE'] as const
}

export function getDeleteApiPodcastsIdEpisodeEpisodeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.podcasts>[0],
  params2: Parameters<ReturnType<typeof client.api.podcasts>['episode']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPodcastsIdEpisodeEpisodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .podcasts(params)
        .episode(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiPodcastsIdEpisodeEpisodeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.podcasts>[0],
  params2: () => Parameters<ReturnType<typeof client.api.podcasts>['episode']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiPodcastsIdEpisodeEpisodeIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchApiPodcastsIdEpisodeEpisodeIdMutationKey() {
  return ['api', '/api/podcasts/{id}/episode/{episodeId}', 'PATCH'] as const
}

export function getPatchApiPodcastsIdEpisodeEpisodeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.podcasts>[0],
  params2: Parameters<ReturnType<typeof client.api.podcasts>['episode']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiPodcastsIdEpisodeEpisodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .podcasts(params)
        .episode(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiPodcastsIdEpisodeEpisodeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.podcasts>[0],
  params2: () => Parameters<ReturnType<typeof client.api.podcasts>['episode']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiPodcastsIdEpisodeEpisodeIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiSeriesIdQueryKey(params: Parameters<typeof client.api.series>[0]) {
  return ['api', '/api/series/{id}', params] as const
}

export function getApiSeriesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.series>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.series>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.series>[0],
  options?: Parameters<ReturnType<typeof client.api.series>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.series>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSeriesIdQueryKey>
  >({
    queryKey: getApiSeriesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .series(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiSeriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.series>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.series>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.series>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.series>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSeriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.series>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSeriesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPatchApiSeriesIdMutationKey() {
  return ['api', '/api/series/{id}', 'PATCH'] as const
}

export function getPatchApiSeriesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.series>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.series>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.series>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.series>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.series>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiSeriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.series(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiSeriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.series>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.series>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.series>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.series>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.series>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiSeriesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
