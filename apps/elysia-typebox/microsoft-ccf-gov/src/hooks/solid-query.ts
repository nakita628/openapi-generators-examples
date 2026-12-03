import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getGovKey() {
  return ['gov'] as const
}

export function getGovApiQueryKey() {
  return ['gov', '/gov/api'] as const
}

export function getGovApiQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.gov.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.api.get>>['error'], null>,
>(options?: Parameters<typeof client.gov.api.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gov.api.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGovApiQueryKey>
  >({
    queryKey: getGovApiQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.api.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGovApi<
  TData = Extract<Awaited<ReturnType<typeof client.gov.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.api.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.gov.api.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGovApiQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.api.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGovApiQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGovCommitQueryKey(options?: Parameters<typeof client.gov.commit.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gov', '/gov/commit', keyArgs] as const
}

export function getGovCommitQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.gov.commit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.commit.get>>['error'], null>,
>(options?: Parameters<typeof client.gov.commit.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gov.commit.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGovCommitQueryKey>
  >({
    queryKey: getGovCommitQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.commit.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGovCommit<
  TData = Extract<Awaited<ReturnType<typeof client.gov.commit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.commit.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.gov.commit.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGovCommitQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.commit.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGovCommitQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGovMembersProposalsQueryKey() {
  return ['gov', '/gov/members/proposals'] as const
}

export function getGovMembersProposalsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.gov.members.proposals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.members.proposals.get>>['error'], null>,
>(options?: Parameters<typeof client.gov.members.proposals.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gov.members.proposals.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGovMembersProposalsQueryKey>
  >({
    queryKey: getGovMembersProposalsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.members.proposals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGovMembersProposals<
  TData = Extract<
    Awaited<ReturnType<typeof client.gov.members.proposals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.members.proposals.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.gov.members.proposals.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovMembersProposalsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.members.proposals.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGovMembersProposalsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGovMembersProposalsProposalIdQueryKey(
  params: Parameters<typeof client.gov.members.proposals>[0],
) {
  return ['gov', '/gov/members/proposals/{proposalId}', params] as const
}

export function getGovMembersProposalsProposalIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gov.members.proposals>[0],
  options?: Parameters<ReturnType<typeof client.gov.members.proposals>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovMembersProposalsProposalIdQueryKey>
  >({
    queryKey: getGovMembersProposalsProposalIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.members
        .proposals(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGovMembersProposalsProposalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.gov.members.proposals>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovMembersProposalsProposalIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gov.members.proposals>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGovMembersProposalsProposalIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGovMembersProposalsProposalIdActionsQueryKey(
  params: Parameters<typeof client.gov.members.proposals>[0],
) {
  return ['gov', '/gov/members/proposals/{proposalId}/actions', params] as const
}

export function getGovMembersProposalsProposalIdActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gov.members.proposals>[0],
  options?: Parameters<ReturnType<typeof client.gov.members.proposals>['actions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['actions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovMembersProposalsProposalIdActionsQueryKey>
  >({
    queryKey: getGovMembersProposalsProposalIdActionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.members
        .proposals(params)
        .actions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGovMembersProposalsProposalIdActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['actions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.gov.members.proposals>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['actions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovMembersProposalsProposalIdActionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gov.members.proposals>['actions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGovMembersProposalsProposalIdActionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getGovMembersProposalsProposalIdBallotsMemberIdQueryKey(
  params: Parameters<typeof client.gov.members.proposals>[0],
  params2: Parameters<ReturnType<typeof client.gov.members.proposals>['ballots']>[0],
) {
  return ['gov', '/gov/members/proposals/{proposalId}/ballots/{memberId}', params, params2] as const
}

export function getGovMembersProposalsProposalIdBallotsMemberIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gov.members.proposals>['ballots']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gov.members.proposals>['ballots']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gov.members.proposals>[0],
  params2: Parameters<ReturnType<typeof client.gov.members.proposals>['ballots']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.gov.members.proposals>['ballots']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.gov.members.proposals>['ballots']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovMembersProposalsProposalIdBallotsMemberIdQueryKey>
  >({
    queryKey: getGovMembersProposalsProposalIdBallotsMemberIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.members
        .proposals(params)
        .ballots(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGovMembersProposalsProposalIdBallotsMemberId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gov.members.proposals>['ballots']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gov.members.proposals>['ballots']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.gov.members.proposals>[0],
  params2: () => Parameters<ReturnType<typeof client.gov.members.proposals>['ballots']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.gov.members.proposals>['ballots']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovMembersProposalsProposalIdBallotsMemberIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.gov.members.proposals>['ballots']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGovMembersProposalsProposalIdBallotsMemberIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostGovMembersProposalsCreateMutationKey() {
  return ['gov', '/gov/members/proposals:create', 'POST'] as const
}

export function getPostGovMembersProposalsCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gov.members)['proposals:create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gov.members)['proposals:create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.gov.members)['proposals:create']['post']>[0]
      options?: Parameters<(typeof client.gov.members)['proposals:create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGovMembersProposalsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gov.members['proposals:create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGovMembersProposalsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gov.members)['proposals:create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gov.members)['proposals:create']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.gov.members)['proposals:create']['post']>[0]
            options?: Parameters<(typeof client.gov.members)['proposals:create']['post']>[1]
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
    const mutationDefaults = getPostGovMembersProposalsCreateMutationOptions<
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

export function getGovMembersStateDigestsMemberIdQueryKey(
  params: Parameters<(typeof client.gov.members)['state-digests']>[0],
) {
  return ['gov', '/gov/members/state-digests/{memberId}', params] as const
}

export function getGovMembersStateDigestsMemberIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.gov.members)['state-digests']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.gov.members)['state-digests']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.gov.members)['state-digests']>[0],
  options?: Parameters<ReturnType<(typeof client.gov.members)['state-digests']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.gov.members)['state-digests']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovMembersStateDigestsMemberIdQueryKey>
  >({
    queryKey: getGovMembersStateDigestsMemberIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.members['state-digests'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGovMembersStateDigestsMemberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.gov.members)['state-digests']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.gov.members)['state-digests']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.gov.members)['state-digests']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.gov.members)['state-digests']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovMembersStateDigestsMemberIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.gov.members)['state-digests']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGovMembersStateDigestsMemberIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGovReceiptQueryKey(options: Parameters<typeof client.gov.receipt.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gov', '/gov/receipt', keyArgs] as const
}

export function getGovReceiptQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.gov.receipt.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.receipt.get>>['error'], null>,
>(options: Parameters<typeof client.gov.receipt.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gov.receipt.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGovReceiptQueryKey>
  >({
    queryKey: getGovReceiptQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.receipt.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGovReceipt<
  TData = Extract<Awaited<ReturnType<typeof client.gov.receipt.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.receipt.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.gov.receipt.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGovReceiptQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.gov.receipt.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGovReceiptQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGovReceiptCoseQueryKey(
  options: Parameters<typeof client.gov.receipt.cose.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gov', '/gov/receipt/cose', keyArgs] as const
}

export function getGovReceiptCoseQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.gov.receipt.cose.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.receipt.cose.get>>['error'], null>,
>(options: Parameters<typeof client.gov.receipt.cose.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gov.receipt.cose.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGovReceiptCoseQueryKey>
  >({
    queryKey: getGovReceiptCoseQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.receipt.cose.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGovReceiptCose<
  TData = Extract<Awaited<ReturnType<typeof client.gov.receipt.cose.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.receipt.cose.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.gov.receipt.cose.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGovReceiptCoseQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.gov.receipt.cose.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGovReceiptCoseQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGovRecoveryEncryptedSharesMemberIdQueryKey(
  params: Parameters<(typeof client.gov.recovery)['encrypted-shares']>[0],
) {
  return ['gov', '/gov/recovery/encrypted-shares/{memberId}', params] as const
}

export function getGovRecoveryEncryptedSharesMemberIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.gov.recovery)['encrypted-shares']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.gov.recovery)['encrypted-shares']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.gov.recovery)['encrypted-shares']>[0],
  options?: Parameters<ReturnType<(typeof client.gov.recovery)['encrypted-shares']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.gov.recovery)['encrypted-shares']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovRecoveryEncryptedSharesMemberIdQueryKey>
  >({
    queryKey: getGovRecoveryEncryptedSharesMemberIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.recovery['encrypted-shares'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGovRecoveryEncryptedSharesMemberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.gov.recovery)['encrypted-shares']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.gov.recovery)['encrypted-shares']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.gov.recovery)['encrypted-shares']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.gov.recovery)['encrypted-shares']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovRecoveryEncryptedSharesMemberIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.gov.recovery)['encrypted-shares']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGovRecoveryEncryptedSharesMemberIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGovServiceConstitutionQueryKey() {
  return ['gov', '/gov/service/constitution'] as const
}

export function getGovServiceConstitutionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.gov.service.constitution.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.service.constitution.get>>['error'], null>,
>(options?: Parameters<typeof client.gov.service.constitution.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.gov.service.constitution.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovServiceConstitutionQueryKey>
  >({
    queryKey: getGovServiceConstitutionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.service.constitution.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGovServiceConstitution<
  TData = Extract<
    Awaited<ReturnType<typeof client.gov.service.constitution.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.service.constitution.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.gov.service.constitution.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovServiceConstitutionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.service.constitution.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGovServiceConstitutionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGovServiceInfoQueryKey() {
  return ['gov', '/gov/service/info'] as const
}

export function getGovServiceInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.gov.service.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.service.info.get>>['error'], null>,
>(options?: Parameters<typeof client.gov.service.info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gov.service.info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGovServiceInfoQueryKey>
  >({
    queryKey: getGovServiceInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.service.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGovServiceInfo<
  TData = Extract<Awaited<ReturnType<typeof client.gov.service.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.service.info.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.gov.service.info.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGovServiceInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.service.info.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGovServiceInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGovServiceJavascriptAppQueryKey(
  options?: Parameters<(typeof client.gov.service)['javascript-app']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gov', '/gov/service/javascript-app', keyArgs] as const
}

export function getGovServiceJavascriptAppQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gov.service)['javascript-app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gov.service)['javascript-app']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.gov.service)['javascript-app']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gov.service)['javascript-app']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovServiceJavascriptAppQueryKey>
  >({
    queryKey: getGovServiceJavascriptAppQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.service['javascript-app'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGovServiceJavascriptApp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gov.service)['javascript-app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gov.service)['javascript-app']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gov.service)['javascript-app']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovServiceJavascriptAppQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.gov.service)['javascript-app']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGovServiceJavascriptAppQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGovServiceJavascriptModulesQueryKey() {
  return ['gov', '/gov/service/javascript-modules'] as const
}

export function getGovServiceJavascriptModulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gov.service)['javascript-modules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gov.service)['javascript-modules']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.gov.service)['javascript-modules']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gov.service)['javascript-modules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovServiceJavascriptModulesQueryKey>
  >({
    queryKey: getGovServiceJavascriptModulesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.service['javascript-modules'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGovServiceJavascriptModules<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gov.service)['javascript-modules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gov.service)['javascript-modules']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gov.service)['javascript-modules']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovServiceJavascriptModulesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.gov.service)['javascript-modules']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGovServiceJavascriptModulesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGovServiceJavascriptModulesModuleNameQueryKey(
  params: Parameters<(typeof client.gov.service)['javascript-modules']>[0],
) {
  return ['gov', '/gov/service/javascript-modules/{moduleName}', params] as const
}

export function getGovServiceJavascriptModulesModuleNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.gov.service)['javascript-modules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.gov.service)['javascript-modules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.gov.service)['javascript-modules']>[0],
  options?: Parameters<ReturnType<(typeof client.gov.service)['javascript-modules']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.gov.service)['javascript-modules']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovServiceJavascriptModulesModuleNameQueryKey>
  >({
    queryKey: getGovServiceJavascriptModulesModuleNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.service['javascript-modules'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGovServiceJavascriptModulesModuleName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.gov.service)['javascript-modules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.gov.service)['javascript-modules']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.gov.service)['javascript-modules']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.gov.service)['javascript-modules']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovServiceJavascriptModulesModuleNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.gov.service)['javascript-modules']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGovServiceJavascriptModulesModuleNameQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getGovServiceJoinPolicyQueryKey() {
  return ['gov', '/gov/service/join-policy'] as const
}

export function getGovServiceJoinPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gov.service)['join-policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gov.service)['join-policy']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.gov.service)['join-policy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gov.service)['join-policy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovServiceJoinPolicyQueryKey>
  >({
    queryKey: getGovServiceJoinPolicyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.service['join-policy'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGovServiceJoinPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gov.service)['join-policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gov.service)['join-policy']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gov.service)['join-policy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovServiceJoinPolicyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.gov.service)['join-policy']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGovServiceJoinPolicyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGovServiceJwkQueryKey() {
  return ['gov', '/gov/service/jwk'] as const
}

export function getGovServiceJwkQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.gov.service.jwk.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.service.jwk.get>>['error'], null>,
>(options?: Parameters<typeof client.gov.service.jwk.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gov.service.jwk.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGovServiceJwkQueryKey>
  >({
    queryKey: getGovServiceJwkQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.service.jwk.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGovServiceJwk<
  TData = Extract<Awaited<ReturnType<typeof client.gov.service.jwk.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.service.jwk.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.gov.service.jwk.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGovServiceJwkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.service.jwk.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGovServiceJwkQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGovServiceMembersQueryKey() {
  return ['gov', '/gov/service/members'] as const
}

export function getGovServiceMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.gov.service.members.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.service.members.get>>['error'], null>,
>(options?: Parameters<typeof client.gov.service.members.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gov.service.members.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGovServiceMembersQueryKey>
  >({
    queryKey: getGovServiceMembersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.service.members.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGovServiceMembers<
  TData = Extract<
    Awaited<ReturnType<typeof client.gov.service.members.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.service.members.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.gov.service.members.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovServiceMembersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.service.members.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGovServiceMembersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGovServiceMembersMemberIdQueryKey(
  params: Parameters<typeof client.gov.service.members>[0],
) {
  return ['gov', '/gov/service/members/{memberId}', params] as const
}

export function getGovServiceMembersMemberIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.members>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.members>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gov.service.members>[0],
  options?: Parameters<ReturnType<typeof client.gov.service.members>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gov.service.members>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovServiceMembersMemberIdQueryKey>
  >({
    queryKey: getGovServiceMembersMemberIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.service
        .members(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGovServiceMembersMemberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.members>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.members>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.gov.service.members>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gov.service.members>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovServiceMembersMemberIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gov.service.members>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGovServiceMembersMemberIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGovServiceNodesQueryKey() {
  return ['gov', '/gov/service/nodes'] as const
}

export function getGovServiceNodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.gov.service.nodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.service.nodes.get>>['error'], null>,
>(options?: Parameters<typeof client.gov.service.nodes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gov.service.nodes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGovServiceNodesQueryKey>
  >({
    queryKey: getGovServiceNodesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.service.nodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGovServiceNodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.gov.service.nodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.service.nodes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.gov.service.nodes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovServiceNodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.service.nodes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGovServiceNodesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGovServiceNodesNodeIdQueryKey(
  params: Parameters<typeof client.gov.service.nodes>[0],
) {
  return ['gov', '/gov/service/nodes/{nodeId}', params] as const
}

export function getGovServiceNodesNodeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.nodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gov.service.nodes>[0],
  options?: Parameters<ReturnType<typeof client.gov.service.nodes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gov.service.nodes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovServiceNodesNodeIdQueryKey>
  >({
    queryKey: getGovServiceNodesNodeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.service
        .nodes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGovServiceNodesNodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.nodes>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.gov.service.nodes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gov.service.nodes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovServiceNodesNodeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gov.service.nodes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGovServiceNodesNodeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGovServiceTransactionsCommitQueryKey() {
  return ['gov', '/gov/service/transactions/commit'] as const
}

export function getGovServiceTransactionsCommitQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.gov.service.transactions.commit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.gov.service.transactions.commit.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.gov.service.transactions.commit.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.gov.service.transactions.commit.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovServiceTransactionsCommitQueryKey>
  >({
    queryKey: getGovServiceTransactionsCommitQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.service.transactions.commit.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGovServiceTransactionsCommit<
  TData = Extract<
    Awaited<ReturnType<typeof client.gov.service.transactions.commit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.gov.service.transactions.commit.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.gov.service.transactions.commit.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovServiceTransactionsCommitQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.service.transactions.commit.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGovServiceTransactionsCommitQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGovServiceTransactionsTransactionIdQueryKey(
  params: Parameters<typeof client.gov.service.transactions>[0],
) {
  return ['gov', '/gov/service/transactions/{transactionId}', params] as const
}

export function getGovServiceTransactionsTransactionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gov.service.transactions>[0],
  options?: Parameters<ReturnType<typeof client.gov.service.transactions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gov.service.transactions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovServiceTransactionsTransactionIdQueryKey>
  >({
    queryKey: getGovServiceTransactionsTransactionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.service
        .transactions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGovServiceTransactionsTransactionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.transactions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.gov.service.transactions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gov.service.transactions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovServiceTransactionsTransactionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gov.service.transactions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGovServiceTransactionsTransactionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGovServiceUsersQueryKey() {
  return ['gov', '/gov/service/users'] as const
}

export function getGovServiceUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.gov.service.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.service.users.get>>['error'], null>,
>(options?: Parameters<typeof client.gov.service.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gov.service.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGovServiceUsersQueryKey>
  >({
    queryKey: getGovServiceUsersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.service.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGovServiceUsers<
  TData = Extract<
    Awaited<ReturnType<typeof client.gov.service.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.service.users.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.gov.service.users.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovServiceUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.service.users.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGovServiceUsersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGovServiceUsersUserIdQueryKey(
  params: Parameters<typeof client.gov.service.users>[0],
) {
  return ['gov', '/gov/service/users/{userId}', params] as const
}

export function getGovServiceUsersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gov.service.users>[0],
  options?: Parameters<ReturnType<typeof client.gov.service.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gov.service.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovServiceUsersUserIdQueryKey>
  >({
    queryKey: getGovServiceUsersUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.service
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGovServiceUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.users>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.gov.service.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gov.service.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovServiceUsersUserIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gov.service.users>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGovServiceUsersUserIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGovTxQueryKey(options: Parameters<typeof client.gov.tx.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gov', '/gov/tx', keyArgs] as const
}

export function getGovTxQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.gov.tx.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.tx.get>>['error'], null>,
>(options: Parameters<typeof client.gov.tx.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gov.tx.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGovTxQueryKey>
  >({
    queryKey: getGovTxQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.tx.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGovTx<
  TData = Extract<Awaited<ReturnType<typeof client.gov.tx.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.tx.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.gov.tx.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGovTxQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.gov.tx.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGovTxQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
