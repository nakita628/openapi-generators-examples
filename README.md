# openapi-generators-examples

Code generated from the same OpenAPI documents by four generators, one app per generator × mode × validator. Business logic is left out: the point is the generated code and whether it type-checks. The generators leave handler bodies empty, and an empty body returns `void`, which no typed handler accepts, so `scripts/generate.ts` fills each one with `throw new Error('Not implemented')` (its type, `never`, fits every handler).

New documents are added every day by the routine in [docs/daily-routine.md](./docs/daily-routine.md). The result of every app × document, with the cause of each failure, is in [docs/typecheck.md](./docs/typecheck.md).

| Generator | Target |
| --- | --- |
| [wakusei](https://github.com/nakita628/wakusei) | [oRPC](https://orpc.dev/) (contract / server mode) |
| [openapi-to-trpc](https://github.com/nakita628/openapi-to-trpc) | [tRPC](https://trpc.io/) |
| [takibi-hono](https://github.com/nakita628/takibi-hono) | [Hono](https://hono.dev/) (plain, [hono-openapi](https://hono.dev/examples/hono-openapi), [`defineHandler`](https://hono.dev/docs/helpers/factory#definehandler)) |
| [asphodelos](https://github.com/nakita628/asphodelos) | [Elysia](https://elysiajs.com/), with the [Eden Treaty](https://elysiajs.com/eden/treaty/overview.html) client and the hooks of seven client libraries |

## Layout

```text
openapi/                       the input documents (vendored, see Specs below)
openapi/sources.json           where each document comes from: URL, pinned commit, ETag, sha256
apps/<app>/<spec>/             one generation: <generator>.config.ts + src/
apps/<app>/package.json        the runtime dependencies of that app's generated code
apps/<app>/BUILD.bazel         typecheck() from tools/typecheck.bzl
scripts/apps.ts                the app matrix: generator, mode, validator and documents of each app
scripts/generate.ts            writes each config and runs the generator
scripts/typecheck.ts           tsc for each app × document
scripts/sources.ts             adds documents and notices the ones that changed upstream
scripts/results.ts             docs/results.json, and docs/typecheck.md written from it
docs/                          the daily routine, its candidates, and the results
```

### Apps

| Generator | Apps |
| --- | --- |
| wakusei | `wakusei-contract-{zod,valibot,arktype}`, `wakusei-server-{zod,valibot,arktype}` |
| openapi-to-trpc | `openapi-to-trpc-{zod,valibot,arktype,effect}` |
| takibi-hono | `hono-{zod,valibot,typebox,arktype,effect}` |
| takibi-hono (`openapi: true`) | `hono-openapi-{zod,valibot,typebox,arktype,effect}` |
| takibi-hono (`defineHandler`, Hono 5) | `hono-define-handler-{zod,valibot,arktype,effect}` |
| asphodelos | `elysia-typebox`: the app and modules, `src/lib/client.ts` (Eden Treaty) and `src/hooks/{swr,tanstack-query,preact-query,solid-query,vue-query,svelte-query,angular-query}.ts` |

### Specs

The first five came from hono-takibi-examples, and the daily routine takes the next ones from its README, in order ([docs/candidates.md](./docs/candidates.md)). The generators read local files only, so the documents are committed under `openapi/`. [openapi/sources.json](./openapi/sources.json) records where each one comes from, and `bun scripts/sources.ts check` lists the ones that changed upstream. The table is written by `bun scripts/results.ts write`.

<!-- specs:start -->
| Spec | Document | Source | Added |
| --- | --- | --- | --- |
| [discord](./openapi/discord.json) | Discord HTTP API (Preview) 10 | <https://raw.githubusercontent.com/discord/discord-api-spec/main/specs/openapi.json> ([pinned](https://github.com/discord/discord-api-spec/blob/654230017d4f5ee3e6a59a769ffc40cf61001e3f/specs/openapi.json)) | 2026-11-21 |
| [figma](./openapi/figma.yaml) | Figma API 0.47.0 | <https://raw.githubusercontent.com/figma/rest-api-spec/main/openapi/openapi.yaml> ([pinned](https://github.com/figma/rest-api-spec/blob/af027cd20aca8326a41115e4d15bbdf875158e81/openapi/openapi.yaml)) | 2026-12-03 |
| [freee-accounting](./openapi/freee-accounting.json) | freee会計 API v1.0 | <https://raw.githubusercontent.com/freee/freee-api-schema/master/v2020_06_15/open-api-3/api-schema.json> ([pinned](https://github.com/freee/freee-api-schema/blob/0f61528c2dceb5c14e4fb84f0fa377550da0156d/v2020_06_15/open-api-3/api-schema.json)) | 2026-12-02 |
| [freee-hr](./openapi/freee-hr.json) | freee人事労務 API 2022-02-01 | <https://raw.githubusercontent.com/freee/freee-api-schema/master/hr/open-api-3/api-schema.json> ([pinned](https://github.com/freee/freee-api-schema/blob/0f61528c2dceb5c14e4fb84f0fa377550da0156d/hr/open-api-3/api-schema.json)) | 2026-12-02 |
| [freee-iv](./openapi/freee-iv.yaml) | freee請求書 API v1 | <https://raw.githubusercontent.com/freee/freee-api-schema/master/iv/open-api-3/api-schema.yml> ([pinned](https://github.com/freee/freee-api-schema/blob/0f61528c2dceb5c14e4fb84f0fa377550da0156d/iv/open-api-3/api-schema.yml)) | 2026-12-02 |
| [freee-sm](./openapi/freee-sm.yaml) | freee販売 API 2026-02-16 | <https://raw.githubusercontent.com/freee/freee-api-schema/master/sm/open-api-3/api-schema.yml> ([pinned](https://github.com/freee/freee-api-schema/blob/0f61528c2dceb5c14e4fb84f0fa377550da0156d/sm/open-api-3/api-schema.yml)) | 2026-12-03 |
| [gitlab](./openapi/gitlab.yaml) | GitLab REST API 19.7 | <https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/api/openapi/openapi_v3.yaml> ([pinned](https://gitlab.com/gitlab-org/gitlab/-/blob/62176ddfe68402d99ff8ae3ae107c7fe2838e8ea/doc/api/openapi/openapi_v3.yaml)) | 2026-11-26 |
| [line-channel-access-token](./openapi/line-channel-access-token.yaml) | Channel Access Token API 0.0.1 | <https://raw.githubusercontent.com/line/line-openapi/main/channel-access-token.yml> ([pinned](https://github.com/line/line-openapi/blob/967498a4e192914679ad0571d5845b29aa9755de/channel-access-token.yml)) | 2026-11-24 |
| [line-insight](./openapi/line-insight.yaml) | LINE Messaging API(Insight) 0.0.1 | <https://raw.githubusercontent.com/line/line-openapi/main/insight.yml> ([pinned](https://github.com/line/line-openapi/blob/967498a4e192914679ad0571d5845b29aa9755de/insight.yml)) | 2026-11-24 |
| [line-liff](./openapi/line-liff.yaml) | LIFF server API 1.0.0 | <https://raw.githubusercontent.com/line/line-openapi/main/liff.yml> ([pinned](https://github.com/line/line-openapi/blob/967498a4e192914679ad0571d5845b29aa9755de/liff.yml)) | 2026-11-25 |
| [line-manage-audience](./openapi/line-manage-audience.yaml) | LINE Messaging API 0.0.1 | <https://raw.githubusercontent.com/line/line-openapi/main/manage-audience.yml> ([pinned](https://github.com/line/line-openapi/blob/967498a4e192914679ad0571d5845b29aa9755de/manage-audience.yml)) | 2026-11-25 |
| [line-messaging-api](./openapi/line-messaging-api.yaml) | LINE Messaging API 0.0.1 | <https://raw.githubusercontent.com/line/line-openapi/main/messaging-api.yml> ([pinned](https://github.com/line/line-openapi/blob/967498a4e192914679ad0571d5845b29aa9755de/messaging-api.yml)) | 2026-11-26 |
| [line-module](./openapi/line-module.yaml) | LINE Messaging API 0.0.1 | <https://raw.githubusercontent.com/line/line-openapi/main/module.yml> ([pinned](https://github.com/line/line-openapi/blob/967498a4e192914679ad0571d5845b29aa9755de/module.yml)) | 2026-11-26 |
| [line-module-attach](./openapi/line-module-attach.yaml) | LINE Messaging API 0.0.1 | <https://raw.githubusercontent.com/line/line-openapi/main/module-attach.yml> ([pinned](https://github.com/line/line-openapi/blob/967498a4e192914679ad0571d5845b29aa9755de/module-attach.yml)) | 2026-12-01 |
| [line-shop](./openapi/line-shop.yaml) | Mission Stickers API 0.0.1 | <https://raw.githubusercontent.com/line/line-openapi/main/shop.yml> ([pinned](https://github.com/line/line-openapi/blob/967498a4e192914679ad0571d5845b29aa9755de/shop.yml)) | 2026-12-01 |
| [line-webhook](./openapi/line-webhook.yaml) | Webhook Type Definition 1.0.0 | <https://raw.githubusercontent.com/line/line-openapi/main/webhook.yml> ([pinned](https://github.com/line/line-openapi/blob/967498a4e192914679ad0571d5845b29aa9755de/webhook.yml)) | 2026-12-01 |
| [openai](./openapi/openai.yaml) | OpenAI API 2.3.0 | <https://raw.githubusercontent.com/openai/openai-openapi/main/openapi.yaml> ([pinned](https://github.com/openai/openai-openapi/blob/ae233e02e5dcfcefb434cc3b55b5749e28b4c005/openapi.yaml)) | 2026-11-21 |
| [paypal-billing-subscriptions-v1](./openapi/paypal-billing-subscriptions-v1.json) | Subscriptions 1.8 | <https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/billing_subscriptions_v1.json> ([pinned](https://github.com/paypal/paypal-rest-api-specifications/blob/90e8041ffe02d80c452d2b476bedd59a8d219bdc/openapi/billing_subscriptions_v1.json)) | 2026-12-03 |
| [petstore](./openapi/petstore.json) | Swagger Petstore - OpenAPI 3.0 1.0.27 | <https://petstore3.swagger.io/api/v3/openapi.json> | 2026-11-21 |
| [spotify](./openapi/spotify.yaml) | Spotify Web API with fixes and improvements from sonallux 2026.5.31 | <https://raw.githubusercontent.com/sonallux/spotify-web-api/main/fixed-spotify-open-api.yml> ([pinned](https://github.com/sonallux/spotify-web-api/blob/f02c40936c591459617491c62fef0b555b8fd63e/fixed-spotify-open-api.yml)) | 2026-11-21 |
| [stripe](./openapi/stripe.json) | Stripe API 2026-09-30.endive | <https://raw.githubusercontent.com/stripe/openapi/master/openapi/spec3.json> ([pinned](https://github.com/stripe/openapi/blob/5237fa08d785bc435df80fe40c2416e2848e49b7/openapi/spec3.json)) | 2026-11-25 |
| [train-travel](./openapi/train-travel.json) | Train Travel API 1.0.0 | <https://raw.githubusercontent.com/readmeio/oas-examples/main/3.1/json/train-travel.json> ([pinned](https://github.com/readmeio/oas-examples/blob/060d4ffbbe63003f923c8cd7268ee39a495cf21f/3.1/json/train-travel.json)) | 2026-11-21 |
| [twilio](./openapi/twilio.json) | Twilio - Api 1.0.0 | <https://raw.githubusercontent.com/twilio/twilio-oai/main/spec/json/twilio_api_v2010.json> ([pinned](https://github.com/twilio/twilio-oai/blob/090e1654f5ca1f6a01b6a117fbec5f75c44f44d7/spec/json/twilio_api_v2010.json)) | 2026-11-24 |
<!-- specs:end -->

## Commands

The repository is a [bun workspace](https://bun.com/docs/install/workspaces) (`apps/*`); bun installs, generates and type-checks.

```bash
bun install
bun run generate                      # every app × spec
bun scripts/generate.ts wakusei       # the apps whose name starts with it
bun scripts/generate.ts "" petstore   # one spec, every app
bun run typecheck                     # tsc in every app × spec, one at a time; recorded in docs/results.json
bun scripts/results.ts write          # docs/typecheck.md and the Specs table above
bun scripts/sources.ts check          # the documents that changed upstream
```

Under bun the generators run on bun as well (`bun --bun`), which is 2-3x faster than node for takibi-hono, wakusei and openapi-to-trpc and produces the same output. `node scripts/generate.ts` still works.

The type checks can also run as Bazel tests, `bun run test` (`bazel test //...`). Bazel ([bazelisk](https://github.com/bazelbuild/bazelisk) from the root devDependencies) reads `pnpm-lock.yaml` through [rules_js](https://github.com/aspect-build/rules_js), so a dependency change has to land in both lockfiles: `bun install` and `pnpm install --lockfile-only`. The catalog is likewise listed twice, in `package.json` (bun) and `pnpm-workspace.yaml` (pnpm). A new app needs its `package.json` in `MODULE.bazel`'s `data` list and its `node_modules` line in `.bazelignore`.

## Known issues

Problems found while generating are reported where the code lives: schema generation in [nakita628/truth](https://github.com/nakita628/truth/issues) (schema-truth / oas-truth, which wakusei, openapi-to-trpc and takibi-hono build on), everything else in the generator's own repository. [docs/typecheck.md](./docs/typecheck.md) lists every failing app × document with its cause.

| Issue | Effect here |
| --- | --- |
| [takibi-hono#96](https://github.com/nakita628/takibi-hono/issues/96) effect `allOf` code uses `SchemaGetter` and `SchemaIssue` without importing them | the takibi-hono Effect apps fail on Discord, LINE Messaging API, LINE Webhook, OpenAI, Spotify, Train Travel, freee人事労務, freee販売, Figma and PayPal Subscriptions (the component schema file too) |
| [truth#206](https://github.com/nakita628/truth/issues/206) a valibot cyclic `allOf` of a defaulted property and a partial member is not assignable to `GenericSchema` | the six Valibot apps fail `TS2322` on Figma (6 errors; `IsLayerTrait.visible` has `default: true`) |
| [truth#207](https://github.com/nakita628/truth/issues/207) a large cyclic discriminated `oneOf` is a nested ArkType scope union and hits `TS2589` | the six ArkType apps fail `TS2589` on Figma (`SubcanvasNode`, 20 or 21 errors) |
| [truth#203](https://github.com/nakita628/truth/issues/203) a `$ref` to a path-item schema is emitted as an undeclared identifier | wakusei, openapi-to-trpc and takibi-hono fail `TS2304` on freee人事労務; the 14 takibi-hono apps also fail it on freee会計 (form bodies that `$ref` the JSON body) |
| [takibi-hono#101](https://github.com/nakita628/takibi-hono/issues/101) about 1900 routes in one handler file overflow the call stack on Node.js | none under bun; GitLab (1873 operations under `/api/v4`) overflows on Node.js once #102 is out of the way |
| [takibi-hono#102](https://github.com/nakita628/takibi-hono/issues/102) a single quote in a path ends the route's string literal, so the run stops with a parse error | the 14 takibi-hono apps cannot be generated for GitLab (one NuGet path has quotes) |
| [asphodelos#94](https://github.com/nakita628/asphodelos/issues/94) a path segment named `subscribe` is read by Eden as a WebSocket, so the hook's call chain does not type-check | the `elysia-typebox` hooks fail on Stripe (1 path) and GitLab (4 paths) |
| [asphodelos#95](https://github.com/nakita628/asphodelos/issues/95) a path segment named `post` next to `POST` on its parent cannot be reached through Eden | the `elysia-typebox` hooks fail on Stripe (2 paths) |
| [asphodelos#96](https://github.com/nakita628/asphodelos/issues/96) two paths that differ only by a `-` segment get the same hook names | the `elysia-typebox` hooks fail on GitLab (3 pairs of paths) |
| [wakusei#39](https://github.com/nakita628/wakusei/issues/39) two paths that differ only by a `-` segment get the same name, so the generated file declares it twice | the six wakusei apps fail on GitLab (3 pairs of paths) |
| [openapi-to-trpc#65](https://github.com/nakita628/openapi-to-trpc/issues/65) two paths that differ only by a `-` segment get the same procedure name, so the router object has the key twice | the four openapi-to-trpc apps fail on GitLab (3 pairs of paths) |
| [truth#200](https://github.com/nakita628/truth/issues/200) ArkType narrows a binary string's `minLength` / `maxLength` by spreading a `File` | the ArkType apps fail `TS2488` on GitLab's two upload bodies |
| [truth#201](https://github.com/nakita628/truth/issues/201) a length-narrowed string unioned with a `$ref` is emitted with `type().or("Alias")`, and the alias is unresolvable inside the scope | the ArkType apps fail `TS2345` on Stripe (about 23572 errors) |
| [truth#204](https://github.com/nakita628/truth/issues/204) a recursive helper type drops null from a nullable property | the Zod, Valibot and Effect apps fail `TS2322` on Stripe (86 errors) |
